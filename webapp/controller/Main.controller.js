sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "datamonitering/model/models"
], (Controller,createJSONModel) => {
    "use strict";

    return Controller.extend("datamonitering.controller.Main", {
        
        onInit() {
             var oModel = createJSONModel("model/data.json");
             this.getView().setModel(oModel);
        }
    });
});