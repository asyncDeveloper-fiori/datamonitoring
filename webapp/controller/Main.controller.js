sap.ui.define(
  ["sap/ui/core/mvc/Controller", "datamonitering/model/models","sap/m/MessageBox"],
  (Controller, models,MessageBox) => {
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
        var dataServer = this.getView()
          .getModel()
          .getProperty("/serverMetrics");
        var newDataServer = {
          cpuUsage: Math.floor(Math.random() * 100),
          memoryUsage: Math.floor(Math.random() * 100),
        };
        if(newDataServer.cpuUsage>90 && this.getView().byId("idVizFrameServer").getVisible()){
          MessageBox.error("High CPU Usage detected: "+newDataServer.cpuUsage+"%");
        }
        dataServer.push(newDataServer);
        this.getView().getModel().setProperty("/serverMetrics", dataServer);

        var dataSensor = this.getView()
          .getModel()
          .getProperty("/sensorMatrics");
        var newDataSensor = {
          temperature: Math.floor(Math.random() * (40 - 30)) + 30,
          humidity: Math.floor(Math.random() * (10 - 5)) + 5,
        };
        dataSensor.push(newDataSensor);
        this.getView().getModel().setProperty("/sensorMatrics", dataSensor);

        var initialSpots = this.getView()
          .getModel()
          .getProperty("/spots")[0]
          .pos.split(";");
        var lat = parseFloat(initialSpots[0]);
        var lng = parseFloat(initialSpots[1]);
        var newSpot = {
          pos: this.pathSpots(lat, lng),
          tooltip: "Order ID: 1234\nStatus: In Transit",
          type: "Inactive",
          text: "1234",
        };
        this.getView().getModel().getProperty("/spots").pop();
        var dataSpots = this.getView().getModel().getProperty("/spots");
        dataSpots.push(newSpot);
        this.getView().getModel().setProperty("/spots", dataSpots);
        console.log(this.getView().getModel().getProperty("/spots"));

        setTimeout(() => {
          this.dataAddedFunction();
        }, 5000);
      },
      onShowServer() {
        this.getView().byId("idVizFrameServer").setVisible(true);
        this.getView().byId("idVizFrameSensor").setVisible(false);
        this.getView().byId("vbi").setVisible(false);
        this.getView().byId("logisticsHeader").setVisible(false);
      },
      onShowSensor() {
        this.getView().byId("idVizFrameSensor").setVisible(true);
        this.getView().byId("idVizFrameServer").setVisible(false);
        this.getView().byId("vbi").setVisible(false);
        this.getView().byId("logisticsHeader").setVisible(false);
      },
      onShowLogistics() {
        this.getView().byId("idVizFrameSensor").setVisible(false);
        this.getView().byId("idVizFrameServer").setVisible(false);
        this.getView().byId("vbi").setVisible(true);
        this.getView().byId("logisticsHeader").setVisible(true);
      },
      pathSpots(lat, lng, stepSize = 0.00001) {
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * stepSize;
        const deltaLat = distance * Math.cos(angle);
        const deltaLng = distance * Math.sin(angle);

        const newLat = lat + deltaLat;
        const newLng = lng + deltaLng;

        return `${newLat};${newLng};0`;
      },
    });
  }
);
