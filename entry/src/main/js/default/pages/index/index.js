import UiSizes from "../../UiSizes.js";

export default {
  data: {
    uiSizes: {},
    lf: "\n",
    numbers: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    isMale: true,
    bmi: 0,
    score_bmi: "",
    score_肺活量: "",
    score_坐位体前屈: "",
    score_立定跳远: "",
    score_五十米跑: "",
    score_耐力跑: "",
    score_引体向上仰卧起坐: "",
    totalScore: "",
    bonusScore_耐力跑: 0,
    bonusScore_引体向上仰卧起坐: 0,
  },
  onInit() {
    UiSizes.init(uiSizes => {
      this.uiSizes = uiSizes;
    });
  },
  onSelect_性别(data) {
    this.isMale = data.newValue == "男";
  },
  onSelect_年级(data) {
    selection.grade = data.newValue;
  },
  onSelect_身高_0(data) {
    selection.身高 = "" + data.newValue + selection.身高[1] + selection.身高[2];
    this.calcScore_bmi();
  },
  onSelect_身高_1(data) {
    selection.身高 = "" + selection.身高[0] + data.newValue + selection.身高[2];
    this.calcScore_bmi();
  },
  onSelect_身高_2(data) {
    selection.身高 = "" + selection.身高[0] + selection.身高[1] + data.newValue;
    this.calcScore_bmi();
  },
  onSelect_体重_0(data) {
    selection.体重 = "" + data.newValue + selection.体重[1] + selection.体重[2];
    this.calcScore_bmi();
  },
  onSelect_体重_1(data) {
    selection.体重 = "" + selection.体重[0] + data.newValue + selection.体重[2];
    this.calcScore_bmi();
  },
  onSelect_体重_2(data) {
    selection.体重 = "" + selection.体重[0] + selection.体重[1] + data.newValue;
    this.calcScore_bmi();
  },
  onSelect_肺活量_0(data) {
    selection.肺活量 = "" + data.newValue + selection.肺活量[1] + selection.肺活量[2] + selection.肺活量[3];
    this.calcScore("肺活量");
  },
  onSelect_肺活量_1(data) {
    selection.肺活量 = "" + selection.肺活量[0] + data.newValue + selection.肺活量[2] + selection.肺活量[3];
    this.calcScore("肺活量");
  },
  onSelect_肺活量_2(data) {
    selection.肺活量 = "" + selection.肺活量[0] + selection.肺活量[1] + data.newValue + selection.肺活量[3];
    this.calcScore("肺活量");
  },
  onSelect_肺活量_3(data) {
    selection.肺活量 = "" + selection.肺活量[0] + selection.肺活量[1] + selection.肺活量[2] + data.newValue;
    this.calcScore("肺活量");
  },
  onSelect_坐位体前屈_0(data) {
    selection.坐位体前屈 = "" + data.newValue + selection.坐位体前屈[1] + selection.坐位体前屈[2] + selection.坐位体前屈[3];
    this.calcScore("坐位体前屈");
  },
  onSelect_坐位体前屈_1(data) {
    selection.坐位体前屈 = "" + selection.坐位体前屈[0] + data.newValue + selection.坐位体前屈[2] + selection.坐位体前屈[3];
    this.calcScore("坐位体前屈");
  },
  onSelect_坐位体前屈_2(data) {
    selection.坐位体前屈 = "" + selection.坐位体前屈[0] + selection.坐位体前屈[1] + data.newValue + selection.坐位体前屈[3];
    this.calcScore("坐位体前屈");
  },
  onSelect_坐位体前屈_3(data) {
    selection.坐位体前屈 = "" + selection.坐位体前屈[0] + selection.坐位体前屈[1] + selection.坐位体前屈[2] + data.newValue;
    this.calcScore("坐位体前屈");
  },
  onSelect_立定跳远_0(data) {
    selection.立定跳远 = "" + data.newValue + selection.立定跳远[1] + selection.立定跳远[2];
    this.calcScore("立定跳远");
  },
  onSelect_立定跳远_1(data) {
    selection.立定跳远 = "" + selection.立定跳远[0] + data.newValue + selection.立定跳远[2];
    this.calcScore("立定跳远");
  },
  onSelect_立定跳远_2(data) {
    selection.立定跳远 = "" + selection.立定跳远[0] + selection.立定跳远[1] + data.newValue;
    this.calcScore("立定跳远");
  },
  onSelect_五十米跑_0(data) {
    selection.五十米跑 = "" + data.newValue + selection.五十米跑[1] + selection.五十米跑[2];
    this.calcScore("五十米跑");
  },
  onSelect_五十米跑_1(data) {
    selection.五十米跑 = "" + selection.五十米跑[0] + data.newValue + selection.五十米跑[2];
    this.calcScore("五十米跑");
  },
  onSelect_五十米跑_2(data) {
    selection.五十米跑 = "" + selection.五十米跑[0] + selection.五十米跑[1] + data.newValue;
    this.calcScore("五十米跑");
  },
  onSelect_耐力跑_0(data) {
    selection.耐力跑 = "" + data.newValue + selection.耐力跑[1] + selection.耐力跑[2];
    this.calcScore("耐力跑");
  },
  onSelect_耐力跑_1(data) {
    selection.耐力跑 = "" + selection.耐力跑[0] + data.newValue + selection.耐力跑[2];
    this.calcScore("耐力跑");
  },
  onSelect_耐力跑_2(data) {
    selection.耐力跑 = "" + selection.耐力跑[0] + selection.耐力跑[1] + data.newValue;
    this.calcScore("耐力跑");
  },
  onSelect_引体向上仰卧起坐_0(data) {
    selection.引体向上仰卧起坐 = "" + data.newValue + selection.引体向上仰卧起坐[1];
    this.calcScore("引体向上仰卧起坐");
  },
  onSelect_引体向上仰卧起坐_1(data) {
    selection.引体向上仰卧起坐 = "" + selection.引体向上仰卧起坐[0] + data.newValue;
    this.calcScore("引体向上仰卧起坐");
  },
  calcScore(entry) {
    this["score_" + entry] = 0;
    this["bonusScore_" + entry] = 0;

    let v;
    if (entry == "坐位体前屈") v = +(selection[entry][0] + selection[entry][1] + selection[entry][2] + "." + selection[entry][3]);
    else if (entry == "五十米跑") v = -(selection[entry][0] + selection[entry][1] + "." + selection[entry][2]);
    else if (entry == "耐力跑") v = -60 * selection[entry][0] - +(selection[entry][1] + selection[entry][2]);
    else v = +selection[entry];
    let key = "" + entry + "_" + (this.isMale ? "男生" : "女生") + "_" + selection.grade;
    let i = 0;
    while (i < standard.score.length) {
      if (v >= standard[key][i]) {
        this["score_" + entry] = standard.score[i];
        break;
      }
      i++;
    }

    if (this["score_" + entry] != 100 || entry != "耐力跑" && entry != "引体向上仰卧起坐") return;
    v = v - standard[key][0];
    key = "bonus" + entry + "_" + (this.isMale ? "男生" : "女生");
    i = 0;
    while (i < standard.bonusScore.length) {
      if (v >= standard[key][i]) {
        this["bonusScore_" + entry] = standard.bonusScore[i];
        break;
      }
      i++;
    }
  },
  calcScore_bmi() {
    // console.log(身高);
    this.bmi = +(10000 * +selection.体重 / +selection.身高 / +selection.身高).toFixed(2);
    // console.log(this.bmi);
    if (this.bmi <= (this.isMale ? 17.8 : 17.1)) this.score_bmi = 80;
    else if (this.bmi <= 23.9) this.score_bmi = 100;
    else if (this.bmi <= 27.9) this.score_bmi = 80;
    else this.score_bmi = 60;
    // console.log(this.score_bmi);
  },
  calcTotalScore(data) {
    // console.log(data.index);
    if (data.index != 11) return;
    const bonus = this.bonusScore_耐力跑 + this.bonusScore_引体向上仰卧起坐;
    this.totalScore = +(+this.score_bmi * 0.15 + +this.score_肺活量 * 0.15 + +this.score_坐位体前屈 * 0.1 + +this.score_立定跳远 * 0.1 + +this.score_五十米跑 * 0.2 + +this.score_耐力跑 * 0.2 + +this.score_引体向上仰卧起坐 * 0.1).toFixed(2) + (bonus ? ("+" + bonus) : "");
  },
}

const standard = {
  score: [100, 95, 90, 85, 80, 78, 76, 74, 72, 70, 68, 66, 64, 62, 60, 50, 40, 30, 20, 10],
  肺活量_男生_大一大二: [5040, 4920, 4800, 4550, 4300, 4180, 4060, 3940, 3820, 3700, 3580, 3460, 3340, 3220, 3100, 2940, 2780, 2620, 2460, 2300],
  肺活量_男生_大三大四: [5140, 5020, 4900, 4650, 4400, 4280, 4160, 4040, 3920, 3800, 3680, 3560, 3440, 3320, 3200, 3030, 2860, 2690, 2520, 2350],
  肺活量_女生_大一大二: [3400, 3350, 3300, 3150, 3000, 2900, 2800, 2700, 2600, 2500, 2400, 2300, 2200, 2100, 2000, 1960, 1920, 1880, 1840, 1800],
  肺活量_女生_大三大四: [3450, 3400, 3350, 3200, 3050, 2950, 2850, 2750, 2650, 2550, 2450, 2350, 2250, 2150, 2050, 2010, 1970, 1930, 1890, 1850],
  坐位体前屈_男生_大一大二: [24.9, 23.1, 21.3, 19.5, 17.7, 16.3, 14.9, 13.5, 12.1, 10.7, 9.3, 7.9, 6.5, 5.1, 3.7, 2.7, 1.7, 0.7, -0.3, -1.3],
  坐位体前屈_男生_大三大四: [25.1, 23.3, 21.5, 19.9, 18.2, 16.8, 15.4, 14, 12.6, 11.2, 9.8, 8.4, 7, 5.6, 4.2, 3.2, 2.2, 1.2, 0.2, -0.8],
  坐位体前屈_女生_大一大二: [25.8, 24, 22.2, 20.6, 19, 17.7, 16.4, 15.1, 13.8, 12.5, 11.2, 9.9, 8.6, 7.3, 6, 5.2, 4.4, 3.6, 2.8, 2],
  坐位体前屈_女生_大三大四: [26.3, 24.4, 22.4, 21, 19.5, 18.2, 16.9, 15.6, 14.3, 13, 11.7, 10.4, 9.1, 7.8, 6.5, 5.7, 4.9, 4.1, 3.3, 2.5],
  立定跳远_男生_大一大二: [273, 268, 263, 256, 248, 244, 240, 236, 232, 228, 224, 220, 216, 212, 208, 203, 198, 193, 188, 183],
  立定跳远_男生_大三大四: [275, 270, 265, 258, 250, 246, 242, 238, 234, 230, 226, 222, 218, 214, 210, 205, 200, 195, 190, 185],
  立定跳远_女生_大一大二: [207, 201, 195, 188, 181, 178, 175, 172, 169, 166, 163, 160, 157, 154, 151, 146, 141, 136, 131, 126],
  立定跳远_女生_大三大四: [208, 202, 196, 189, 182, 179, 176, 173, 170, 167, 164, 161, 158, 155, 152, 147, 142, 137, 132, 127],
  五十米跑_男生_大一大二: [-6.7, -6.8, -6.9, -7, -7.1, -7.3, -7.5, -7.7, -7.9, -8.1, -8.3, -8.5, -8.7, -8.9, -9.1, -9.3, -9.5, -9.7, -9.9, -10.1],
  五十米跑_男生_大三大四: [-6.6, -6.7, -6.8, -6.9, -7, -7.2, -7.4, -7.6, -7.8, -8, -8.2, -8.4, -8.6, -8.8, -9, -9.2, -9.4, -9.6, -9.8, -10],
  五十米跑_女生_大一大二: [-7.5, -7.6, -7.7, -8, -8.3, -8.5, -8.7, -8.9, -9.1, -9.3, -9.5, -9.7, -9.9, -10.1, -10.3, -10.5, -10.7, -10.9, -11.1, -11.3],
  五十米跑_女生_大三大四: [-7.4, -7.5, -7.6, -7.9, -8.2, -8.4, -8.6, -8.8, -9, -9.2, -9.4, -9.6, -9.8, -10, -10.2, -10.4, -10.6, -10.8, -11, -11.2],
  耐力跑_男生_大一大二: [-197, -202, -207, -214, -222, -227, -232, -237, -242, -247, -252, -257, -262, -267, -272, -292, -312, -332, -352, -372],
  耐力跑_男生_大三大四: [-195, -200, -205, -212, -220, -225, -230, -235, -240, -245, -250, -255, -260, -265, -270, -290, -310, -330, -350, -370],
  耐力跑_女生_大一大二: [-198, -204, -210, -217, -224, -229, -234, -239, -244, -249, -254, -259, -264, -269, -274, -284, -294, -304, -314, -324],
  耐力跑_女生_大三大四: [-196, -202, -208, -215, -222, -227, -232, -237, -242, -247, -252, -257, -262, -267, -272, -282, -292, -302, -312, -322],
  引体向上仰卧起坐_男生_大一大二: [19, 18, 17, 16, 15, NaN, 14, NaN, 13, NaN, 12, NaN, 11, NaN, 10, 9, 8, 7, 6, 5],
  引体向上仰卧起坐_男生_大三大四: [20, 19, 18, 17, 16, NaN, 15, NaN, 14, NaN, 13, NaN, 12, NaN, 11, 10, 9, 8, 7, 6],
  引体向上仰卧起坐_女生_大一大二: [56, 54, 52, 49, 46, 44, 42, 40, 38, 36, 34, 32, 30, 28, 26, 24, 22, 20, 18, 16],
  引体向上仰卧起坐_女生_大三大四: [57, 55, 53, 50, 47, 45, 43, 41, 39, 37, 35, 33, 31, 29, 27, 25, 23, 21, 19, 17],
  bonusScore: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
  bonus耐力跑_男生: [35, 32, 29, 26, 23, 20, 16, 12, 8, 4],
  bonus耐力跑_女生: [50, 45, 40, 35, 30, 25, 20, 15, 10, 5],
  bonus引体向上仰卧起坐_男生: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
  bonus引体向上仰卧起坐_女生: [13, 12, 11, 10, 9, 8, 7, 6, 4, 2],
};

const selection = {
  grade: "大一大二",
  身高: "000",
  体重: "000",
  肺活量: "0000",
  坐位体前屈: "0000",
  立定跳远: "000",
  五十米跑: "000",
  耐力跑: "000",
  引体向上仰卧起坐: "00",
};