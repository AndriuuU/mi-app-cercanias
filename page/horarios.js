import * as hmUI from "@zos/ui";
import { BasePage } from "@zeppos/zml/base-page";

Page(BasePage({
  build() {
    this.request({ method: "GET_RENFE" }).then((data) => {
      // data.result contiene tu array de trenes
      data.result.forEach((tren, index) => {
        hmUI.createWidget(hmUI.widget.TEXT, {
          x: 20, y: 50 + (index * 50), w: 400, h: 40,
          text: `${tren.hora} -> ${tren.destino}`
        });
      });
    });
  }
}));