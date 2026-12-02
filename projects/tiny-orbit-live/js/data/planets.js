export const planets = [
  {
    id: "sun",
    number: "00",
    symbol: "☼",
    color: "#ffc96e"   //Add all the planets with their respective properties
  },
  {
    id: "mercury",
    number: "01",
    symbol: "1",
    color: "#aaa59d"   //Всі планети з їхніми відповідними властивостями
  },
  {
    id: "venus",
    number: "02",
    symbol: "2",
    color: "#e3b777"
  },
  {
    id: "earth",
    number: "03",
    symbol: "3",
    color: "#66a8ed"
  },
  {
    id: "mars",
    number: "04",
    symbol: "4",
    color: "#d4775c"
  },
  {
    id: "jupiter",
    number: "05",
    symbol: "5",
    color: "#dfab83"
  },
  {
    id: "saturn",
    number: "06",
    symbol: "6",
    color: "#e0cc91"
  },
  {
    id: "uranus",
    number: "07",
    symbol: "7",
    color: "#91d6db"
  },
  {
    id: "neptune",
    number: "08",
    symbol: "8",
    color: "#617be0"
  }
];

export const planetIds = planets.map(({ id }) => id);
