import { MessageBuilder } from "@zeppos/zml/base";
import { getPackageInfo } from "@zos/app";

const { appId } = getPackageInfo();

const messageBuilder = new MessageBuilder({
  appId,
});

const API_URL = "https://tu-api.com/horarios";

messageBuilder.listen(() => {});

messageBuilder.on("GET_HORARIOS", async ({ params }, callback) => {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    callback({
      success: true,
      data,
    });
  } catch (error) {
    callback({
      success: false,
      error: error?.message || "Unknown error",
    });
  }
});

AppSideService({
  onInit() {
    console.log("App Side Service started");
  },

  onRun() {},

  onDestroy() {
    console.log("App Side Service destroyed");
  },
});