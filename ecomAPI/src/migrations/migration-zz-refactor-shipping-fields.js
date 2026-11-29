"use strict";

const table = "Orderproducts";
const legacyFields = {
  shippingProvider: "provider",
  ghnDistrictId: "districtId",
  ghnWardCode: "wardCode",
  ghnAddress: "address",
  shipCode: "shipCode",
  shippingFee: "shippingFee",
};

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const columns = await queryInterface.describeTable(table);
    if (!columns.shippingData) {
      await queryInterface.addColumn(table, "shippingData", {
        type: Sequelize.JSON,
        allowNull: true,
      });
    }

    const existing = Object.keys(legacyFields).filter((column) => columns[column]);
    if (!existing.length) {
      return;
    }

    const hasLegacyData = existing.map((column) => `${column} IS NOT NULL`);
    const hasGhnData = existing
      .filter((column) => column.startsWith("ghn"))
      .map((column) => `${column} IS NOT NULL`);
    const defaultProvider = hasGhnData.length
      ? `CASE WHEN ${hasGhnData.join(" OR ")} THEN 'GHN' ELSE 'internal' END`
      : "'internal'";
    const provider = columns.shippingProvider
      ? `COALESCE(shippingProvider, ${defaultProvider})`
      : defaultProvider;
    const fields = [
      `'provider', ${provider}`,
      ...existing
        .filter((column) => column !== "shippingProvider")
        .map((column) => `'${legacyFields[column]}', ${column}`),
    ];
    await queryInterface.sequelize.query(`
      UPDATE Orderproducts
      SET shippingData = JSON_OBJECT(${fields.join(", ")}, 'migratedAt', NOW())
      WHERE shippingData IS NULL AND (${hasLegacyData.join(" OR ")})
    `);

    // Drop columns only after copying the legacy values.
    for (const column of existing) {
      await queryInterface.removeColumn(table, column);
    }
  },

  down: async (queryInterface, Sequelize) => {
    const columns = await queryInterface.describeTable(table);
    const types = {
      shippingProvider: Sequelize.STRING,
      ghnDistrictId: Sequelize.INTEGER,
      ghnWardCode: Sequelize.STRING,
      ghnAddress: Sequelize.TEXT,
      shipCode: Sequelize.STRING,
      shippingFee: Sequelize.INTEGER,
    };
    for (const [column, type] of Object.entries(types)) {
      if (!columns[column]) {
        await queryInterface.addColumn(table, column, { type, allowNull: true });
      }
    }

    const assignments = Object.entries(legacyFields).map(
      ([column, field]) =>
        `${column} = NULLIF(JSON_UNQUOTE(JSON_EXTRACT(shippingData, '$.${field}')), 'null')`
    );
    await queryInterface.sequelize.query(`
      UPDATE Orderproducts
      SET ${assignments.join(", ")}
      WHERE shippingData IS NOT NULL
    `);
  },
};
