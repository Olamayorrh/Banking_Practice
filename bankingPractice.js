const acctOne = {
  name: "joseph Philip",
  balance: 4000,
  currency: "USD",
  type: "savings",
};

const acctTwo = {
  name: "Elizabeth Jones",
  balance: 5000,
  currency: "USD",
  type: "checking",
};

const acctThree = {
  name: "Mohammed Bello",
  balance: 10000,
  currency: "NGN",
  type: "savings",
};

const acctFour = {
  name: "blessing Udeh",
  balance: 3000,
  currency: "NGN",
  type: "checking",
};

//Bonus Account

const acctEuro = {
  name: "Emmanuel Benson",
  balance: 5000,
  currency: "EUR",
  type: "savings",
};


//question 2

const depositAmount1 = 2000;
const depositAmount2 = 1500;

const creditAcct1 = (acctOne.balance += depositAmount1);
acctOne.balance = creditAcct1;
console.log(`AccountOne balance is : ${acctOne.balance} ${acctOne.currency}`);

const creditAcct2 = (acctTwo.balance += depositAmount2);
acctTwo.balance = creditAcct2;
console.log(`AccountTwo balance is : ${acctTwo.balance} ${acctTwo.currency}`);

//question 3

const withdrawAmount1 = 5000;
const withdrawalAmount2 = 10000;

if (acctThree.balance > withdrawAmount1) {
  acctThree.balance -= withdrawAmount1;
  console.log(`Transfer successful`);
  console.log(
    `AccountThree balance : ${acctThree.balance} ${acctThree.currency}`
  );
} else {
  console.log(
    `withdrawal denied from ${acctThree.name} ${acctThree.currency} : Insufficient funds`
  );
}

if (acctFour.balance > withdrawalAmount2) {
  acctFour.balance -= withdrawalAmount2;
  console.log(`Transfer successful`);
  console.log(`AccountFour balance : ${acctFour.balance}`);
} else {
  console.log(`withdrawal denied from ${acctFour.name}: Insufficient funds`);
}

//question 4

const transferAmount = 5000;

if (acctOne.currency == acctFour.currency) {
  const transact1 = (acctOne.balance -= transferAmount);
  acctOne.balance = transact1;
  console.log(`AccountOne balance is: ${acctOne.balance}`);

  const transact2 = (acctFour.balance += transferAmount);
  acctTwo.balance = transact2;
  console.log(`AccountTwo balance is: ${acctTwo.balance}`);
} else {
  console.log("Transfer failed: currency mismatch");
}

//question 5

//account type check on account1

if (acctOne.type == "savings") {
  let interest = acctOne.balance * 0.02; //added 2% (0.02) interest
  acctOne.balance += interest;
  console.log(`Account1PlusInterest: ${acctOne.balance} ${acctOne.currency}`);
} else if (acctOne.type == "checking") {
  let serviceCharge = 50; //subtracting a 50 unit charge based on the currency
  acctOne.balance -= serviceCharge;
  console.log(`Account1MinusSrvChrg: ${acctOne.balance} ${acctOne.currency}`);
}

//account type check on account2

if (acctTwo.type == "savings") {
  let interest = acctTwo.balance * 0.02; //added 2% (0.02) interest
  acctTwo.balance += interest;
  console.log(`Account2PlusInterest: ${acctTwo.balance} ${acctTwo.currency}`);
} else if (acctTwo.type == "checking") {
  let serviceCharge = 50; //subtracting a 50 unit charge based on the currency
  acctTwo.balance -= serviceCharge;
  console.log(`Account2MinusSrvChrg: ${acctTwo.balance} ${acctTwo.currency}`);
}

//account type check on account3

if (acctThree.type == "savings") {
  let interest = acctThree.balance * 0.02; //added 2% (0.02) interest
  acctThree.balance += interest;
  console.log(
    `Account3PlusInterest: ${acctThree.balance} ${acctThree.currency}`
  );
} else if (acctThree.type == "checking") {
  let serviceCharge = 50; //subtracting a 50 unit charge based on the currency
  acctThree.balance -= serviceCharge;
  console.log(
    `Account3MinusSrvChrg: ${acctThree.balance} ${acctThree.currency}`
  );
}

//account type check on account4

if (acctFour.type == "savings") {
  let interest = acctFour.balance * 0.02; //added 2% (0.02) interest
  acctFour.balance += interest;
  console.log(`Account4PlusInterest: ${acctFour.balance} ${acctFour.currency}`);
} else if (acctFour.type == "checking") {
  let serviceCharge = 50; //subtracting a 50 unit charge based on the currency
  acctFour.balance -= serviceCharge;
  console.log(`Account4MinusSrvChrg: ${acctFour.balance} ${acctFour.currency}`);
}

// question 6

if (
  acctOne.balance > acctTwo.balance &&
  acctOne.balance > acctThree.balance &&
  acctOne.balance > acctFour.balance
) {
  console.log(`AccountOne has the highest balance`);
} else if (
  acctTwo.balance > acctOne.balance &&
  acctTwo.balance > acctThree.balance &&
  acctTwo.balance > acctFour.balance
) {
  console.log(`AccountTwo has the highest balance`);
} else if (
  acctThree.balance > acctOne.balance &&
  acctThree.balance > acctTwo.balance &&
  acctThree.balance > acctFour.balance
) {
  console.log(`AccountThree has the highest balance`);
} else if (
  acctFour.balance > acctOne.balance &&
  acctFour.balance > acctTwo.balance &&
  acctFour.balance > acctThree.balance
) {
  console.log(`AccountFour has the highest balance`);
} else if (
  acctOne.balance == acctTwo.balance ||
  acctOne.balance == acctThree.balance ||
  acctOne.balance == acctFour.balance ||
  acctTwo.balance == acctOne.balance ||
  acctTwo.balance == acctThree.balance ||
  acctTwo.balance == acctFour.balance ||
  acctThree.balance == acctOne.balance ||
  acctThree.balance == acctTwo.balance ||
  acctThree.balance == acctFour.balance ||
  acctFour.balance == acctOne.balance ||
  acctFour.balance == acctTwo.balance ||
  acctFour.balance == acctThree.balance
) {
  console.log(`There are two accounts with equall balance`);
}

if (
  acctOne.balance < acctTwo.balance &&
  acctOne.balance < acctThree.balance &&
  acctOne.balance < acctFour.balance
) {
  console.log(`AccountOne has the lowest balance`);
} else if (
  acctTwo.balance < acctOne.balance &&
  acctTwo.balance < acctThree.balance &&
  acctTwo.balance < acctFour.balance
) {
  console.log(`AccountTwo has the lowest balance`);
} else if (
  acctThree.balance < acctOne.balance &&
  acctThree.balance < acctTwo.balance &&
  acctThree.balance < acctFour.balance
) {
  console.log(`AccountThree has the lowest balance`);
} else if (
  acctFour.balance < acctOne.balance &&
  acctFour.balance < acctTwo.balance &&
  acctFour.balance < acctThree.balance
) {
  console.log(`AccountFour has the lowest balance`);
}

//question 7

//balance check for account1
if (acctOne.balance > 0) {
  console.log(`Account1': "active"`);
}
if (acctOne.balance === 0) {
  console.log(`Account1 : Empty`);
}

if (acctOne.balance < 0) {
  console.log(`Account1: overdrawn`);
}

//balance check for account2
if (acctTwo.balance > 0) {
  console.log(`Account2': "active"`);
}
if (acctTwo.balance === 0) {
  console.log(`Account2 : Empty`);
}

if (acctTwo.balance < 0) {
  console.log(`Account2: overdrawn`);
}

//balance check for account3
if (acctThree.balance > 0) {
  console.log(`Account3': "active"`);
}
if (acctThree.balance === 0) {
  console.log(`Account3 : Empty`);
}

if (acctThree.balance < 0) {
  console.log(`Account3: overdrawn`);
}

//balance check for account4
if (acctFour.balance > 0) {
  console.log(`Account4: "active"`);
}
if (acctFour.balance === 0) {
  console.log(`Account4 :" Empty"`);
}

if (acctFour.balance < 0) {
  console.log(`Account4: "overdrawn"`);
}

//question 8

//account1 summary:

console.log(`Account1 summary: account Name: ${acctOne.name}, Account Balance: ${acctOne.balance} ${acctOne.currency}`);
console.log(`Account2 summary: account Name: ${acctTwo.name}, Account Balance: ${acctTwo.balance} ${acctTwo.currency}`);
console.log(`Account3 summary: account Name: ${acctThree.name}, Account Balance: ${acctThree.balance} ${acctThree.currency}`);
console.log(`Account4 summary: account Name: ${acctFour.name}, Account Balance: ${acctFour.balance} ${acctFour.currency}`);


//question 9

const transAmount = 1500;

//using 1EURO = 1.1 USD
let Euro = 1.1;

//console.log(acctOne.balance);

const crditAcct1 = 1500 * Euro;
console.log(crditAcct1);

acctOne.balance += crditAcct1
console.log(`Account1 new balance: ${acctOne.balance} ${acctOne.currency}`);

//acctEuro balance

acctEuro.balance -= crditAcct1;
console.log(`Euro Account remaining Balance ${acctEuro.balance} ${acctEuro.currency}`);
