import UiSizes from "../../UiSizes.js"

export default {
  data: {
    uiSizes: {},
  },
  onInit() {
    UiSizes.init(uiSizes => {
      this.uiSizes = uiSizes;
    });
  }
}
