sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("project3.controller.Main", {

    onInit: function () {

      var oData = {
        Products: [
          { ProductID: 1, ProductName: "Chai", UnitPrice: 18.00, UnitsInStock: 39, Discontinued: false },
          { ProductID: 2, ProductName: "Chang", UnitPrice: 19.00, UnitsInStock: 17, Discontinued: false },
          { ProductID: 3, ProductName: "Aniseed Syrup", UnitPrice: 10.00, UnitsInStock: 13, Discontinued: false },
          { ProductID: 4, ProductName: "Chef Anton's Cajun Seasoning", UnitPrice: 22.00, UnitsInStock: 53, Discontinued: false },
          { ProductID: 5, ProductName: "Chef Anton's Gumbo Mix", UnitPrice: 21.35, UnitsInStock: 0, Discontinued: true },
          { ProductID: 6, ProductName: "Grandma's Boysenberry Spread", UnitPrice: 25.00, UnitsInStock: 120, Discontinued: false },
          { ProductID: 7, ProductName: "Uncle Bob's Organic Dried Pears", UnitPrice: 30.00, UnitsInStock: 15, Discontinued: true },
          { ProductID: 8,  ProductName: "Northwoods Cranberry Sauce", UnitPrice: 40.00, UnitsInStock: 6,  Discontinued: false },
          { ProductID: 9,  ProductName: "Mishi Kobe Niku", UnitPrice: 97.00, UnitsInStock: 29, Discontinued: true },
          { ProductID: 10, ProductName: "Ikura", UnitPrice: 31.00, UnitsInStock: 31, Discontinued: false },
          { ProductID: 11, ProductName: "Queso Cabrales", UnitPrice: 21.00, UnitsInStock: 22, Discontinued: false },
          { ProductID: 12, ProductName: "Queso Manchego La Pastora", UnitPrice: 38.00, UnitsInStock: 86, Discontinued: false },
          { ProductID: 13, ProductName: "Konbu", UnitPrice: 6.00,  UnitsInStock: 24, Discontinued: false },
          { ProductID: 14, ProductName: "Tofu", UnitPrice: 23.25, UnitsInStock: 35, Discontinued: false },
          { ProductID: 15, ProductName: "Genen Shouyu", UnitPrice: 15.50, UnitsInStock: 39, Discontinued: false },
          { ProductID: 16, ProductName: "Pavlova", UnitPrice: 17.45, UnitsInStock: 29, Discontinued: false },
          { ProductID: 17, ProductName: "Alice Mutton", UnitPrice: 39.00, UnitsInStock: 0,  Discontinued: true },
          { ProductID: 18, ProductName: "Carnarvon Tigers", UnitPrice: 62.50, UnitsInStock: 42, Discontinued: false },
          { ProductID: 19, ProductName: "Teatime Chocolate Biscuits", UnitPrice: 9.20, UnitsInStock: 25, Discontinued: false },
          { ProductID: 20, ProductName: "Sir Rodney's Marmalade", UnitPrice: 81.00, UnitsInStock: 40, Discontinued: false }
        ]
      };

      var oModel = new JSONModel(oData);
      this.getView().setModel(oModel);
    },

    onSearch: function (oEvent) {
      var sQuery = oEvent.getParameter("newValue");
      var oTable = this.byId("productsTable");
      var oBinding = oTable.getBinding("items");

      var aFilters = [];
      if (sQuery) {
        aFilters.push(
          new Filter("ProductName", FilterOperator.Contains, sQuery)
        );
      }

      oBinding.filter(aFilters);
    },

    onFilterAvailable: function (oEvent) {
      var bState = oEvent.getParameter("state");
      var oTable = this.byId("productsTable");
      var oBinding = oTable.getBinding("items");

      if (bState) {
        oBinding.filter([
          new Filter("Discontinued", FilterOperator.EQ, false)
        ]);
      } else {
        oBinding.filter([]);
      }
    }

  });
});
