// let flower = 'ვარდია'

// switch(flower) {
//     case 'ვარდი':
//         console.log('ვარდი წითელია')
//         break;
//     default:
//         console.log('რა ვარდებზე მებაზრები')
// }

// 1.
function multiply(a, b) {
  console.log(a * b);
}

multiply(5, 7);

// 2.
let age = 19;
function checkAge(age) {
  if (age >= 18) {
    console.log("შენ ხარ სრულწლოვანი");
  } else {
    console.log("შენ ხარ არასრულწლოვანი");
  }
}
checkAge(age);

// 3.

function isEvenOrOdd(number) {
  if (number % 2 === 0) {
    console.log(`${number} ლუწია`);
  } else {
    console.log(`${number} კენტია`);
  }
}

isEvenOrOdd(15);

// 4.

function getDayName(dayNumber) {
  switch (dayNumber) {
    case 1:
      console.log("ორშაბათი");
      break;
    case 2:
      console.log("სამშაბათი");
      break;
    case 3:
      console.log("ოთხშაბათი");
      break;
    case 4:
      console.log("ხუთშაბათი");
      break;
    case 5:
      console.log("პარასკევი");
      break;
    case 6:
      console.log("შაბათი");
      break;
    default:
      console.log("კვირა");
  }
}

getDayName(2);

// 5.

function compareNumbers(a, b) {
  if (a > b) {
    console.log("A is bigger");
  } else if (b > a) {
    console.log("B is bigger");
  } else {
    console.log("A and B are equal");
  }
}

compareNumbers(15, 20);

// 6.
let addOperator = "+";

function calculator(a, b, operator) {
  if (operator === "+") {
    console.log(a + b);
  } else if (operator === "-") {
    console.log(a - b);
  } else if (operator === "*") {
    console.log(a * b);
  } else if (operator === "/") {
    console.log(a / b);
  } else {
    console.log("ასეთი ოპერატორი არ უსწავლებიათ ჩემთვის");
  }
}

calculator(15, 20, addOperator);

// 7.

function celsiusToFarenheit(Celsius) {
  console.log(`${Celsius}C = ${Celsius * 1.8 + 32} F`);
}
celsiusToFarenheit(5);

// 8.

function findMax(a, b, c) {
  if (a > b > c) {
    console.log("A is Biggest");
  } else if (b > a > c) {
    console.log("B is Biggest");
  } else {
    console.log("C is Biggest");
  }
}

findMax(10, 15, 20);

// 9.

function checkSign(num) {
  if (num > 0) {
    console.log(`${num} დადებითი რიცხვია`);
  } else if (num < 0) {
    console.log(`${num} უარყოფითი რიცხვია`);
  } else {
    console.log("რიცხვი ნულის ტოლია");
  }
}

checkSign(19);

// 10.

function getMonthName(monthNumber) {
  switch (monthNumber) {
    case 1:
      console.log("იანვარი");
      break;
    case 2:
      console.log("თებერვალი");
      break;
    case 3:
      console.log("მარტი");
      break;
    case 4:
      console.log("აპრილი");
      break;
    case 5:
      console.log("მაისი");
      break;
    case 6:
      console.log("ივნისი");
      break;
    case 7:
      console.log("ივლისი");
      break;
    case 8:
      console.log("აგვისტო");
      break;
    case 9:
      console.log("სექტემბერი");
      break;
    case 10:
      console.log("ოქტომბერი");
      break;
    case 11:
      console.log("ნოემბერი");
      break;
    default:
      console.log("დეკემბერი");
  }
}

getMonthName(3);

// 11.

function multiplyIfGreaterThanFive(number) {
  if (number >= 5) {
    console.log(number * 10);
  } else {
    console.log("რიცხვი მცირეა");
  }
}

multiplyIfGreaterThanFive(11);

// 12.

function getSeason(seasonNumber) {
  switch (seasonNumber) {
    case 1:
      console.log("გაზაფხული");
      break;
    case 2:
      console.log("ზაფხული");
      break;
    case 3:
      console.log("შემოდგომა");
      break;
    case 4:
      console.log("ზამთარი");
      break;
    default:
      console.log("სულ ოთხი სეზონია ჯიგარო");
  }
}

getSeason(2)


// 13. 

function checkPrice (price) {
    if (price > 100) {
        console.log('ფასი მაღალია')
    }
    else {
        console.log('ფასი ნორმალურია')
    }
}

checkPrice(25)


// 14. 


function switchCalculator (a,b, operator) {
    switch(operator) {
        case '+':
            console.log(a + b)
            break;
            case '-':
            console.log(a - b)
            break;
            
            case '*':
            console.log(a * b)
            break;
            
            case '/':
            console.log(a / b)
            break;
            default:
                console.log('ასეთი ოპერატორი არ ვიცი')
            
            
    }
}


switchCalculator(23,15, addOperator)


// 15. 

function positiveSum (a,b) {
    if (a > 0 && b > 0) {
        console.log(a + b)
    }
    else {
        console.log('ერთ ერთი რიცხვი ან ნულის ტოლია ან უარყოფითია')
    }
}

positiveSum(123,-3)