sap.ui.define(
  ["sap/ui/core/mvc/Controller", "datamonitering/model/models"],
  (Controller, models) => {
    "use strict";

    return Controller.extend("datamonitering.controller.Main", {
      onInit() {
        var oModel = models.createJSONModel("/model/data.json");
        this.getView().setModel(oModel);
        oModel.attachRequestCompleted(() => {
          this.dataAddedFunction();
        });
      },
      dataAddedFunction() {
        var dataServer = this.getView().getModel().getProperty("/serverMetrics");
        var newDataServer = {
          cpuUsage: Math.floor(Math.random() * 100),
          memoryUsage: Math.floor(Math.random() * 100),
        };
        dataServer.push(newDataServer);
        this.getView().getModel().setProperty("/serverMetrics", dataServer);

        var dataSensor = this.getView().getModel().getProperty("/sensorMatrics");
        var newDataSensor = {
          temperature: Math.floor(Math.random() * (40 - 30) ) + 30,
          humidity: Math.floor(Math.random() * (10 - 5) ) + 5,
        };
        dataSensor.push(newDataSensor);
        this.getView().getModel().setProperty("/sensorMatrics", dataSensor);

        setTimeout(() => {
          this.dataAddedFunction();
        }, 5000);
      },
      onShowServer() {
        this.getView().byId("idVizFrameServer").setVisible(true);
        this.getView().byId("idVizFrameSensor").setVisible(false);
      },
      onShowSensor(){
        this.getView().byId("idVizFrameSensor").setVisible(true);
         this.getView().byId("idVizFrameServer").setVisible(false);
      }
    });
  }
);
