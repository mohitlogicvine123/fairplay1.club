  // in case there are less than 3 data in match odds
  const dummyOdds = [
    {
      price: 0,
      size: 0,
    },
    {
      price: 0,
      size: 0,
    },
    {
      price: 0,
      size: 0,
    }
  ]
  
  export const returnMatchOdds = (data) => {
    switch (data?.length) {
      case 3:
        return data;
      case 2:
        return [...data, dummyOdds?.[0]]
      case 1:
        return [...data, dummyOdds?.[0], dummyOdds?.[1]];
      case 0:
        return [...dummyOdds];
      default:
        return data;
    }
  }