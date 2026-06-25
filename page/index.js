import { createPage } from "@zeppos/zml";
import * as hmUI from "@zos/ui";

const PREFIX = "746M6WW";
const SUFFIX = "bb1269a4bad9b6a3";

function formatTimestamp(date) {
  const pad = (num, len = 2) => String(num).padStart(len, "0");

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())} ` +
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}:` +
    `${pad(date.getSeconds())}.` +
    `${pad(date.getMilliseconds(), 3)}`
  );
}

function buildQrContent() {
  return `${PREFIX}${formatTimestamp(new Date())}${SUFFIX}`;
}

createPage({
  state: {
    qrWidget: null,
    timerId: null,
  },

  build() {
    this.state.qrWidget = hmUI.createWidget(hmUI.widget.QRCODE, {
      x: 20,
      y: 120,
      w: 440,
      h: 440,
      content: buildQrContent(),
    });

    const updateQr = () => {
      if (!this.state.qrWidget) return;

      this.state.qrWidget.setProperty(
        hmUI.prop.MORE,
        {
          content: buildQrContent(),
        }
      );
    };

    updateQr();

    this.state.timerId = setInterval(updateQr, 1000);
  },

  onDestroy() {
    if (this.state.timerId) {
      clearInterval(this.state.timerId);
      this.state.timerId = null;
    }
  },
});