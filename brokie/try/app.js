
// ===== Brokie curriculum: Units 1-4 (Personal finance, green) =====
// Question types: mc, tf, slider, calc, match, order, spot, gap
// Card body: terms wrapped in {curly braces} link to the Dictionary.
const UNITS_A = [
{ n:1, title:"Money basics", tier:"personal", desc:"What money is, why prices rise and how interest snowballs.",
  lessons:[
  { title:"What money is for",
    card:{ idea:"Money does three jobs.",
      body:"{Money} is anything a society agrees to use for three jobs: a {medium of exchange} (you swap it for things), a {unit of account} (prices are quoted in it) and a {store of value} (it keeps its worth over time, more or less). Before money, people had to {barter}, swapping goods directly.",
      example:"Maya sells a bike for $200 (exchange), compares two phones at $400 and $450 (unit of account) and keeps $150 for next month (store of value)."},
    qs:[
      {t:"mc", q:"Which of these is NOT one of money's three classic functions?", opts:["Medium of exchange","Unit of account","Store of value","Source of income"], a:3, exp:"Money measures and transfers value. Income is what you earn; it is not a function of money itself."},
      {t:"tf", q:"If prices double everywhere, money has become a better store of value.", a:false, exp:"When prices double, each dollar buys half as much, so money is storing less value, not more."},
      {t:"gap", q:"A ___ is the function of money that lets us compare the price of a coffee with the price of a car.", opts:["store of value","unit of account","medium of exchange","legal tender"], a:1, exp:"A unit of account is the common yardstick prices are quoted in."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Medium of exchange","Used to pay for goods and services"],["Unit of account","The yardstick prices are quoted in"],["Store of value","Holds purchasing power for later"],["Barter","Swapping goods directly without money"]], exp:"Exchange, account, store: the three jobs. Barter is what happens without money."},
      {t:"mc", q:"Jamal swaps his guitar lessons directly for a friend's plumbing work. This is:", opts:["Barter","A medium of exchange","A store of value","Inflation"], a:0, exp:"No money changed hands, so this is barter: a direct swap of goods or services."}
    ]},
  { title:"Inflation and purchasing power",
    card:{ idea:"Inflation quietly shrinks what your money buys.",
      body:"{Inflation} is the general rise in prices over time. {Purchasing power} is what your money can actually buy. At 5% inflation, $100 of shopping costs $105 next year, so a $100 note buys about 5% less. Inflation is measured by tracking the price of a typical basket of goods. Prices actually falling is {deflation}.",
      example:"Priya's weekly shop costs $80. At 10% inflation the same basket costs $88 a year later. Her $80 now buys only about 91% of it (80 ÷ 88)."},
    qs:[
      {t:"calc", q:"A basket of goods costs $250 today. Inflation is 4%. What will it cost in a year?", a:260, unit:"$", exp:"$250 × 1.04 = $260. Inflation adds 4% to the price of the same basket."},
      {t:"mc", q:"Inflation is 3% and your pay rise is 3%. What happened to your purchasing power?", opts:["It rose 3%","It stayed roughly the same","It fell 3%","It doubled"], a:1, exp:"Prices and pay rose by the same amount, so you can buy about the same basket as before."},
      {t:"tf", q:"Deflation means prices are rising more slowly than before.", a:false, exp:"Prices rising more slowly is disinflation. Deflation is prices actually falling."},
      {t:"slider", q:"Prices rose 50% over a decade. Roughly what share of its original purchasing power does $100 keep?", min:0, max:100, step:1, a:67, tol:5, unit:"%", exp:"$100 now buys what $66.67 bought ten years ago (100 ÷ 150), so about 67%."},
      {t:"gap", q:"Inflation is measured by tracking the price of a ___ of typical goods and services.", opts:["basket","portfolio","ledger","index fund"], a:0, exp:"Statisticians price a fixed basket each month and compare it with a year earlier."}
    ]},
  { title:"Simple vs compound interest",
    card:{ idea:"Compound interest is interest on interest.",
      body:"{Interest} is the price of money: what a borrower pays a lender. {Simple interest} is paid only on the original amount, the {principal}. {Compound interest} is paid on the principal plus the interest already earned, so growth snowballs. The longer the time, the bigger the gap.",
      example:"$1,000 at 10% a year. Simple: $100 a year, so $1,200 after two years. Compound: $1,100 after year one, then 10% of $1,100 = $110, so $1,210. The extra $10 is interest on interest."},
    qs:[
      {t:"calc", q:"$2,000 earns 5% simple interest a year. Total interest after 3 years?", a:300, unit:"$", exp:"Simple interest is the same each year: $2,000 × 5% = $100, times 3 years = $300."},
      {t:"calc", q:"$1,000 compounds at 10% a year. Balance after 3 years?", a:1331, unit:"$", exp:"$1,000 × 1.1 × 1.1 × 1.1 = $1,331. Each year's interest is earned on a bigger balance."},
      {t:"tf", q:"Over a single year with annual compounding, simple and compound interest at the same rate pay the same amount.", a:true, exp:"Compounding only adds interest on interest from the second period onwards."},
      {t:"mc", q:"Why does compound interest grow faster over time?", opts:["Interest is earned on previously earned interest","The interest rate rises each year","Banks add bonuses for loyalty","Inflation increases the balance"], a:0, exp:"The rate stays the same; the balance it applies to keeps growing, so each year's interest is larger."},
      {t:"gap", q:"Future value with compound interest = Principal × (1 + rate) ^ ___", opts:["number of years","interest rate","inflation","principal"], a:0, exp:"You multiply by (1 + rate) once for every year the money compounds."}
    ]}
  ],
  soon:["The time value of money","Nominal vs real returns"] },

{ n:2, title:"Saving and budgeting", tier:"personal", desc:"Take-home pay, where it goes and the cushion that stops crises becoming debt.",
  lessons:[
  { title:"Gross vs net income",
    card:{ idea:"Budget from the money that actually arrives.",
      body:"{Gross income} is your pay before anything is taken off. {Take-home pay} (net income) is what lands in your account after {income tax}, {social security contributions} and pension contributions. A budget should start from net, because that is the money you can actually spend.",
      example:"Tom earns $30,000 gross. After $3,500 income tax, $1,500 social security and $1,500 pension, his net income is $23,500, about $1,958 a month."},
    qs:[
      {t:"calc", q:"Gross pay is $3,000 a month. Deductions: $400 tax, $200 social security, $150 pension. Net pay?", a:2250, unit:"$", exp:"$3,000 − $400 − $200 − $150 = $2,250 take-home."},
      {t:"mc", q:"Which figure should a monthly budget be built on?", opts:["Net income","Gross income","Gross income plus bonus","Annual salary ÷ 10"], a:0, exp:"Only net income is yours to spend. Budgeting from gross plans money that never arrives."},
      {t:"tf", q:"Pension contributions taken from your salary reduce your net pay.", a:true, exp:"They come off before the money reaches you, so take-home pay is lower (though the money is still yours, for later)."},
      {t:"gap", q:"Net income = Gross income − ___", opts:["deductions","savings","rent","inflation"], a:0, exp:"Deductions are tax, social security, pension and anything else taken at source."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Gross income","Pay before deductions"],["Net income","Pay after tax and other deductions"],["Income tax","Tax charged on your earnings"],["Payslip","Document showing pay and deductions"]], exp:"Gross is the headline, net is the reality, and the payslip shows the journey between them."}
    ]},
  { title:"Building a budget",
    card:{ idea:"Give every dollar a job before it arrives.",
      body:"A {budget} is a plan for your net income: what comes in, what must go out, what you choose to spend and what you save. A popular split is {50/30/20}: about 50% on needs (rent, bills, food), 30% on wants and 20% on saving and debt repayment.",
      example:"Net income $2,000 a month. 50/30/20 gives $1,000 for needs, $600 for wants and $400 for saving and paying down debt."},
    qs:[
      {t:"calc", q:"Net income is $2,500 a month. Using 50/30/20, how much goes to saving and debt repayment?", a:500, unit:"$", exp:"20% of $2,500 = $500."},
      {t:"spot", q:"Tap the line that is a want, not a need.", rows:[["Rent","$900"],["Groceries","$300"],["Electricity","$80"],["Streaming","$40"],["Savings","$400"]], a:3, exp:"Rent, food and power are needs. Streaming is enjoyable but optional: a want."},
      {t:"mc", q:"Your plan shows $2,200 going out against $2,000 coming in. The best first fix is:", opts:["Cut wants before needs","Cut savings to zero","Borrow the $200 each month","Ignore it, income may rise"], a:0, exp:"Wants are the flexible part of a budget. Cutting savings or borrowing just moves the problem into the future."},
      {t:"tf", q:"In 50/30/20, the 20 refers to the share of income spent on wants.", a:false, exp:"The 20 is saving and debt repayment. Wants are the 30."},
      {t:"gap", q:"A budget assigns every dollar of ___ income a job before it arrives.", opts:["net","gross","taxable","passive"], a:0, exp:"Net income is what you actually receive, so it is the only sensible starting point."}
    ]},
  { title:"Emergency funds",
    card:{ idea:"A cash cushion stops surprises becoming debt.",
      body:"An {emergency fund} is cash set aside for genuine surprises: job loss, a broken boiler, a vet bill. A common guide is three to six months of essential spending, kept instant-access so you never need expensive debt in a crisis. It is not a holiday fund.",
      example:"Aisha's essentials cost $1,500 a month. A three-month fund is $4,500; six months is $9,000. Saving $300 a month, she reaches $4,500 in 15 months."},
    qs:[
      {t:"calc", q:"Essential monthly costs are $1,800. What is a six-month emergency fund?", a:10800, unit:"$", exp:"$1,800 × 6 = $10,800."},
      {t:"mc", q:"Where should an emergency fund usually be kept?", opts:["An instant-access savings account","Locked away for five years","Spent on a holiday","In a single company's shares"], a:0, exp:"Emergencies do not wait. The fund must be safe and reachable within a day or two."},
      {t:"tf", q:"An emergency fund should be sized against essential spending, not total spending.", a:true, exp:"In a crisis you cut the wants, so the fund only needs to cover what you cannot cut."},
      {t:"calc", q:"Target fund $6,000, saving $250 a month. How many months to reach it?", a:24, unit:"months", exp:"$6,000 ÷ $250 = 24 months."},
      {t:"mc", q:"Which of these is a sensible use of an emergency fund?", opts:["Replacing a broken boiler","A spontaneous weekend away","A new phone upgrade","Topping up a pension"], a:0, exp:"A broken boiler is urgent, unplanned and essential. The others are wants or long-term choices."}
    ]}
  ],
  soon:["Opportunity cost","Saving towards a goal (future value)"] },

{ n:3, title:"Debt and credit", tier:"personal", desc:"What borrowing really costs, and how lenders decide whether to trust you.",
  lessons:[
  { title:"How interest on debt works (APR)",
    card:{ idea:"APR is the price tag on borrowing.",
      body:"{APR}, the annual percentage rate, is the yearly cost of borrowing including interest and standard fees, so loans can be compared. Interest is charged on the outstanding balance, so the bigger and longer the debt, the more you pay in total.",
      example:"Borrow $1,000 at 20% APR and repay nothing for a year: you owe about $1,200. Borrow it at 5% APR: about $1,050. Same money, $150 difference."},
    qs:[
      {t:"calc", q:"You borrow $4,000 at 10% APR and pay nothing for a year (treat as simple interest). How much interest accrues?", a:400, unit:"$", exp:"$4,000 × 10% = $400 for the year."},
      {t:"mc", q:"APR is useful because it:", opts:["Lets you compare the yearly cost of different loans","Tells you the exact monthly payment","Is always lower than the headline rate","Only applies to mortgages"], a:0, exp:"APR rolls interest and standard fees into one yearly rate, so a 7% APR loan can be compared with a 9% one."},
      {t:"tf", q:"A lower APR always means a cheaper loan in total, whatever the term.", a:false, exp:"A lower rate stretched over many more years can cost more in total interest than a higher rate repaid quickly."},
      {t:"gap", q:"APR stands for ___ percentage rate.", opts:["annual","average","adjusted","approved"], a:0, exp:"Annual: it is the cost of borrowing expressed per year."},
      {t:"slider", q:"Borrow $500 at 30% APR for a year and repay nothing. About how much do you owe?", min:500, max:800, step:5, a:650, tol:20, unit:"$", exp:"$500 × 1.30 = $650."}
    ]},
  { title:"Credit cards and minimum payments",
    card:{ idea:"The minimum payment is designed to keep you paying.",
      body:"A {credit card} lets you borrow up to a limit. Pay the full statement balance by the due date and you pay no interest. Pay only the {minimum payment} (often 1 to 3% of the balance) and interest piles up on the rest, so a small debt can take years to clear.",
      example:"$1,000 owed at 24% APR costs about $20 of interest a month ($1,000 × 24% ÷ 12). A $25 minimum payment clears just $5 of the actual debt."},
    qs:[
      {t:"calc", q:"Balance $2,000, APR 18%. Roughly how much interest is charged for one month (balance × APR ÷ 12)?", a:30, unit:"$", exp:"$2,000 × 18% = $360 a year, ÷ 12 = $30 a month."},
      {t:"mc", q:"How do you avoid interest on a credit card?", opts:["Pay the full statement balance by the due date","Pay the minimum on time","Keep the card unused for a year","Pay interest in advance"], a:0, exp:"Clearing the full balance each month means you borrow for free. Paying the minimum on time avoids penalties, not interest."},
      {t:"tf", q:"Paying the minimum payment on time means you are not charged interest.", a:false, exp:"On-time minimums protect your credit record, but interest is still charged on the unpaid balance."},
      {t:"spot", q:"Tap the amount you must pay to owe nothing next month.", rows:[["Statement balance","$1,200"],["Minimum payment","$30"],["Interest this month","$24"],["Credit limit","$3,000"]], a:0, exp:"Only clearing the full statement balance stops interest being charged."},
      {t:"mc", q:"A card charges 24% APR. Monthly interest on $1,000 is about $20 and the minimum payment is $25. How much of the debt is actually repaid that month?", opts:["$5","$25","$20","$45"], a:0, exp:"$20 of the $25 just covers interest. Only $5 reduces what you owe."}
    ]},
  { title:"Credit scores",
    card:{ idea:"Your score is your repayment reputation.",
      body:"A {credit score} is a lender's estimate of how reliably you repay, built from your credit history: paying on time, {credit utilisation} (how much of your available credit you use), how long you have held accounts and recent applications. A higher score usually means cheaper borrowing.",
      example:"Leo uses $1,500 of a $5,000 limit (30% utilisation) and has never missed a payment. Nia maxes a $1,000 card and missed two payments. Leo is offered 6% APR, Nia 29%."},
    qs:[
      {t:"mc", q:"Which habit most helps a credit score?", opts:["Paying every bill on time","Applying for many cards at once","Maxing out your limit","Closing your oldest account"], a:0, exp:"Payment history is the biggest single factor. The other three all tend to lower a score."},
      {t:"calc", q:"You use $900 of a $3,000 credit limit. What is your credit utilisation, in %?", a:30, unit:"%", exp:"$900 ÷ $3,000 = 30%."},
      {t:"tf", q:"Checking your own credit report lowers your score.", a:false, exp:"Checks you make yourself are soft searches and have no effect. Hard searches by lenders can."},
      {t:"gap", q:"Credit ___ is the share of your available credit you are currently using.", opts:["utilisation","rating","history","limit"], a:0, exp:"Lower utilisation suggests you are not stretched; around 30% or below is often cited."},
      {t:"mc", q:"A higher credit score usually leads to:", opts:["Lower interest rates offered by lenders","Higher income tax","Automatic approval for any loan","Lower inflation"], a:0, exp:"Lenders price risk. Less risk, cheaper borrowing. No score guarantees approval."}
    ]}
  ],
  soon:["Good debt vs bad debt","Mortgages and amortisation"] },

{ n:4, title:"Investing basics", tier:"personal", desc:"Risk, return, the main asset families and why not to put all your eggs in one basket.",
  lessons:[
  { title:"Risk and return",
    card:{ idea:"Nobody pays extra return for free.",
      body:"{Return} is what an investment pays you, as income or a rise in price, usually quoted as a % a year. {Risk} is the chance the outcome differs from what you expected, especially losing money. Higher expected returns come with higher risk; that trade-off is the heart of investing.",
      example:"A savings account pays 4% with almost no risk. A new company's shares might return 15% or lose 40%. The extra possible return is the price of accepting that risk."},
    qs:[
      {t:"calc", q:"You invest $5,000 and a year later it is worth $5,400. What is your return, in %?", a:8, unit:"%", exp:"($5,400 − $5,000) ÷ $5,000 = 8%."},
      {t:"mc", q:"In finance, 'risk' most precisely means:", opts:["Uncertainty about outcomes, including losses","Any investment that is not a bank account","The certainty of losing money","Fees charged by brokers"], a:0, exp:"Risk is about the spread of possible outcomes, not a guaranteed loss."},
      {t:"tf", q:"An investment promising high returns with no risk is a classic warning sign.", a:true, exp:"Return is payment for bearing risk. 'High return, no risk' usually means hidden risk or a scam."},
      {t:"gap", q:"Return = (End value − Start value) ÷ ___", opts:["Start value","End value","Risk","Years"], a:0, exp:"You measure the gain relative to what you put in."},
      {t:"slider", q:"Shares bought for $2,000 are sold for $2,300 and paid $100 in dividends along the way. Total return in %?", min:0, max:40, step:1, a:20, tol:2, unit:"%", exp:"Gain $300 + income $100 = $400. $400 ÷ $2,000 = 20%."}
    ]},
  { title:"Asset classes",
    card:{ idea:"Investments come in families.",
      body:"An {asset class} is a family of investments that behave similarly. The main ones: {cash} (safest, lowest return), {bonds} (loans to governments or companies that pay interest), {shares} (part-ownership of companies, higher risk and return) and {property}. {Commodities} like gold and oil are another.",
      example:"Sam's $10,000: $2,000 cash, $3,000 bonds, $5,000 shares. That is 20%, 30% and 50% across three asset classes."},
    qs:[
      {t:"match", q:"Match each asset class to its description.", pairs:[["Cash","Lowest risk, lowest expected return"],["Bonds","Loans that pay regular interest"],["Shares","Part-ownership of a company"],["Property","Buildings and land held for rent or growth"]], exp:"Four of the main asset classes, roughly in order of risk from low to high."},
      {t:"mc", q:"Which asset class has historically had the highest long-run return and the biggest swings?", opts:["Shares","Cash","Government bonds","Savings accounts"], a:0, exp:"Shares sit at the top of the risk-and-return ladder: the best long-run growth and the scariest years."},
      {t:"tf", q:"A bond is a type of share.", a:false, exp:"A bond is a loan; a share is ownership. Bondholders are lenders, shareholders are owners."},
      {t:"calc", q:"$8,000 split 25% cash, 25% bonds, 50% shares. How much is in shares?", a:4000, unit:"$", exp:"50% of $8,000 = $4,000."},
      {t:"gap", q:"Gold and oil are examples of the ___ asset class.", opts:["commodity","equity","fixed income","cash"], a:0, exp:"Commodities are raw materials: metals, energy, crops."}
    ]},
  { title:"Diversification",
    card:{ idea:"Spread it out so one bad bet cannot sink you.",
      body:"{Diversification} means spreading money across many investments so one bad result cannot sink you. It works because assets do not all move together. It reduces the risk specific to any one company, though not the risk of the whole market falling.",
      example:"Ella puts $10,000 into one company that drops 50%: she has $5,000 left. Ola spreads $10,000 across 20 companies; one drops 50%, costing her $250, or 2.5%."},
    qs:[
      {t:"calc", q:"$20,000 spread equally across 10 companies. One goes bust. How much do you lose, in $?", a:2000, unit:"$", exp:"Each holding is $2,000. Losing one costs $2,000, or 10% of the total."},
      {t:"mc", q:"Diversification mainly reduces which kind of risk?", opts:["Risk specific to a single company","The risk of the whole market falling","Inflation risk","Tax risk"], a:0, exp:"Spreading out dilutes company-specific shocks. If every market falls together, diversification between shares helps far less."},
      {t:"tf", q:"Holding shares in 10 different coffee-shop chains is well diversified.", a:false, exp:"They all face the same bean prices, rents and consumer habits, so they tend to fall together."},
      {t:"gap", q:"Diversification works because different assets do not all ___ together.", opts:["move","pay dividends","get taxed","mature"], a:0, exp:"When one asset falls, another may hold or rise, smoothing the overall ride."},
      {t:"mc", q:"Which portfolio is most diversified?", opts:["Global shares, bonds and property","Five technology companies","Banks from a single country","Cash in two bank accounts"], a:0, exp:"Different asset classes, sectors and countries. The others concentrate in one sector or one asset class."}
    ]}
  ],
  soon:["Index funds and ETFs","Fees and their long-run cost","Volatility and time horizon"] }
];

// ===== Brokie curriculum: Units 5-6 (Company finance, blue) =====
const UNITS_B = [
{ n:5, title:"Financial statements", tier:"company", desc:"Read a company like an analyst. All of it on Brewline, a fictional coffee chain.", explorer:true,
  lessons:[
  { title:"The three statements and who reads them",
    card:{ idea:"Three statements, three questions.",
      body:"Companies report in three linked statements. The {income statement} shows profit over a period (did we make money?). The {balance sheet} shows what the company owns and owes at a single date (what are we worth?). The {cash flow statement} shows cash in and out (where did the cash go?). Investors, lenders, managers and the tax authority all read them.",
      example:"Brewline, a coffee chain, made $315k profit last year, holds $1,630k of assets and ended with $150k cash: one fact from each statement."},
    qs:[
      {t:"match", q:"Match each statement to the question it answers.", pairs:[["Income statement","Profit or loss over a period"],["Balance sheet","What is owned and owed at one date"],["Cash flow statement","Cash in and out over a period"],["Notes","Extra detail behind the numbers"]], exp:"Profit, position, cash. The notes explain the assumptions behind all three."},
      {t:"mc", q:"Which statement is a snapshot at a single date rather than a flow over a period?", opts:["Balance sheet","Income statement","Cash flow statement","All three"], a:0, exp:"The balance sheet is dated 'as at 31 December'. The other two cover 'the year ended'."},
      {t:"tf", q:"A lender deciding whether to give Brewline a loan would only need the income statement.", a:false, exp:"A lender cares most about cash to pay interest and assets as security, so the cash flow statement and balance sheet matter just as much."},
      {t:"gap", q:"The ___ statement answers the question: did the company make money this year?", opts:["income","balance","cash flow","equity"], a:0, exp:"Revenue minus costs over the year equals profit: that is the income statement."},
      {t:"mc", q:"Brewline's $150k closing cash appears on which statement?", opts:["Both the balance sheet and the cash flow statement","Only the income statement","Only the notes","None of them"], a:0, exp:"Closing cash is the last line of the cash flow statement and the cash line of the balance sheet. They must agree."}
    ]},
  { title:"The income statement, from revenue to net income",
    card:{ idea:"Profit is built top to bottom.",
      body:"The income statement runs top to bottom. {Revenue} (sales) minus {cost of sales} gives {gross profit}. Take off {operating costs} for {EBITDA}, then {depreciation and amortisation} for {EBIT} (operating profit). Subtract {interest} for {profit before tax}, then tax, and what is left is {net income}: the bottom line.",
      example:"Brewline: revenue $2,400k − cost of sales $960k = gross profit $1,440k. − operating costs $840k = EBITDA $600k. − D&A $120k = EBIT $480k. − interest $60k − tax $105k = net income $315k."},
    qs:[
      {t:"order", q:"Put Brewline's income statement lines in order, top to bottom.", items:["Revenue","Gross profit","EBITDA","EBIT","Profit before tax","Net income"], exp:"Each line is the one above minus another layer of cost: cost of sales, operating costs, D&A, interest, then tax."},
      {t:"calc", q:"Revenue $5,000k, cost of sales $2,000k, operating costs $1,800k. EBITDA, in $k?", a:1200, unit:"$k", exp:"5,000 − 2,000 = 3,000 gross profit. 3,000 − 1,800 = 1,200 EBITDA."},
      {t:"spot", q:"Tap the line that shows what Brewline keeps after paying for its beans, milk and cups.", rows:[["Revenue","2,400"],["Cost of sales","(960)"],["Gross profit","1,440"],["Operating costs","(840)"],["EBITDA","600"]], a:2, exp:"Gross profit is revenue minus the direct cost of what was sold: $2,400k − $960k = $1,440k."},
      {t:"mc", q:"Net income is also called:", opts:["The bottom line","The top line","Gross profit","Cash flow"], a:0, exp:"It is literally the last line. Revenue is the top line."},
      {t:"calc", q:"Profit before tax is $800k and the tax rate is 25%. Net income, in $k?", a:600, unit:"$k", exp:"Tax = 25% × 800 = 200. Net income = 800 − 200 = 600."}
    ]},
  { title:"Gross, operating and net margin",
    card:{ idea:"Margins make companies comparable.",
      body:"A {margin} turns profit into a percentage of revenue, so businesses of different sizes can be compared. {Gross margin} = gross profit ÷ revenue. {Operating margin} = EBIT ÷ revenue. {Net margin} = net income ÷ revenue. Each step down shows how much another layer of costs takes.",
      example:"Brewline: gross margin 1,440 ÷ 2,400 = 60%. Operating margin 480 ÷ 2,400 = 20%. Net margin 315 ÷ 2,400 ≈ 13%. So 60¢ of every $1 survives the beans; 13¢ reaches shareholders."},
    qs:[
      {t:"calc", q:"Revenue $3,000k, gross profit $1,200k. Gross margin, in %?", a:40, unit:"%", exp:"1,200 ÷ 3,000 = 40%."},
      {t:"calc", q:"EBIT $150k on revenue $1,000k. Operating margin, in %?", a:15, unit:"%", exp:"150 ÷ 1,000 = 15%."},
      {t:"mc", q:"Café A: revenue $1m, net income $100k. Café B: revenue $4m, net income $200k. Which has the higher net margin?", opts:["Café A (10% vs 5%)","Café B, because it earns more","They are equal","Cannot tell without the balance sheet"], a:0, exp:"A keeps 10¢ per $1 of sales, B keeps 5¢. B earns more dollars but is less efficient at turning sales into profit."},
      {t:"tf", q:"Operating margin is usually lower than gross margin because operating costs sit between them.", a:true, exp:"Wages, rent and marketing come off after gross profit, so the operating margin is a smaller slice."},
      {t:"gap", q:"Gross margin = Gross profit ÷ ___", opts:["Revenue","Net income","Total assets","Operating costs"], a:0, exp:"All margins divide by revenue. That is what makes them comparable across companies."}
    ]},
  { title:"The balance sheet (assets = liabilities + equity)",
    card:{ idea:"Everything a company has was paid for by someone.",
      body:"The balance sheet lists {assets} (what the company owns or is owed), {liabilities} (what it owes) and {equity} (what belongs to shareholders) at one date. It always balances: Assets = Liabilities + Equity, because everything the company has was funded either by borrowing or by its owners.",
      example:"Brewline at year end: assets $1,630k. Liabilities: payables $230k + loan $500k = $730k. Equity: share capital $300k + retained earnings $600k = $900k. 730 + 900 = 1,630."},
    qs:[
      {t:"gap", q:"Assets = Liabilities + ___", opts:["Equity","Revenue","Cash","Profit"], a:0, exp:"The accounting equation. Equity is the residual: assets minus liabilities."},
      {t:"calc", q:"A company has assets of $900k and liabilities of $350k. What is its equity, in $k?", a:550, unit:"$k", exp:"Equity = Assets − Liabilities = 900 − 350 = 550."},
      {t:"spot", q:"Tap the line that is a liability due within a year.", rows:[["Property, plant & equipment","1,240"],["Inventory","140"],["Receivables","100"],["Cash","150"],["Trade payables","230"],["Bank loan (5 years)","500"]], a:4, exp:"Trade payables are owed to suppliers and settled within weeks, so they are a current liability. The loan is long-term."},
      {t:"match", q:"Match each balance sheet term to its meaning.", pairs:[["Asset","Something the company owns or is owed"],["Liability","Something the company owes"],["Equity","What is left for shareholders"],["Retained earnings","Past profits kept in the business"]], exp:"Assets on one side; liabilities and equity (including retained profits) on the other."},
      {t:"tf", q:"If Brewline borrowed another $100k and kept it as cash, both assets and liabilities would rise by $100k.", a:true, exp:"Cash (an asset) goes up $100k and the loan (a liability) goes up $100k. The sheet still balances."}
    ]},
  { title:"The cash flow statement (operating, investing, financing)",
    card:{ idea:"Cash moves in three buckets.",
      body:"The cash flow statement tracks actual cash in three buckets. {Operating cash flow}: cash from running the business. {Investing cash flow}: cash spent on long-lived assets like shop fit-outs ({capital expenditure}) or received from selling them. {Financing cash flow}: cash from or to lenders and shareholders, such as loans, repayments and {dividends}. The three add up to the change in cash.",
      example:"Brewline: operating +$425k, investing −$260k (new shops), financing −$200k (loan repayment $100k, dividends $100k). Net change −$35k: cash fell from $185k to $150k."},
    qs:[
      {t:"match", q:"Match each item to its bucket or meaning.", pairs:[["Operating","Cash from day-to-day trading"],["Investing","Buying or selling long-lived assets"],["Financing","Cash from or to lenders and owners"],["Dividend","Cash paid out to shareholders"]], exp:"Trading, assets, funding. Dividends sit in the financing bucket."},
      {t:"calc", q:"Operating cash flow $600k, investing −$350k, financing −$150k. Net change in cash, in $k?", a:100, unit:"$k", exp:"600 − 350 − 150 = +100."},
      {t:"mc", q:"Brewline paying $100k back on its bank loan appears under:", opts:["Financing","Operating","Investing","It is not a cash flow"], a:0, exp:"Anything between the company and its lenders or shareholders is financing."},
      {t:"tf", q:"Buying a new espresso machine for a shop is an operating cash flow.", a:false, exp:"A machine lasts years, so it is capital expenditure: an investing cash flow."},
      {t:"calc", q:"Opening cash $185k, operating +$425k, investing −$260k, financing −$200k. Closing cash, in $k?", a:150, unit:"$k", exp:"185 + 425 − 260 − 200 = 150. That is Brewline's year."}
    ]},
  { title:"How the three statements link",
    card:{ idea:"One number travels through all three.",
      body:"The statements are one system. Net income from the income statement starts operating cash flow and is added to {retained earnings} on the balance sheet. Depreciation cut profit but not cash, so it is added back. Closing cash on the cash flow statement is the cash line on the balance sheet.",
      example:"Brewline: net income $315k − dividends $100k = $215k added to retained earnings, which rise from $385k to $600k. Closing cash $150k appears on both statements."},
    qs:[
      {t:"order", q:"Trace Brewline's profit through the statements, in order.", items:["Revenue is earned","Costs, interest and tax are deducted","Net income is calculated","Net income is added to retained earnings","Retained earnings appear in equity on the balance sheet"], exp:"Income statement first, then the bottom line flows into equity on the balance sheet."},
      {t:"calc", q:"Opening retained earnings $385k, net income $315k, dividends $100k. Closing retained earnings, in $k?", a:600, unit:"$k", exp:"385 + 315 − 100 = 600."},
      {t:"mc", q:"Why is depreciation added back in the cash flow statement?", opts:["It reduced profit but no cash left the business","It is a cash expense paid twice","It increases revenue","Tax rules require it"], a:0, exp:"The cash left years ago when the asset was bought. Depreciation is an accounting charge, so we add it back to get to cash."},
      {t:"tf", q:"The cash figure on the balance sheet should equal the closing cash on the cash flow statement.", a:true, exp:"Same cash, same date, two statements. If they differ, something is wrong."},
      {t:"gap", q:"Closing retained earnings = Opening retained earnings + Net income − ___", opts:["Dividends","Depreciation","Revenue","Interest"], a:0, exp:"Profit paid out as dividends leaves the business, so it never reaches retained earnings."}
    ]},
  { title:"Profit is not cash",
    card:{ idea:"You can be profitable and still run out of money.",
      body:"Profit counts sales when earned and costs when incurred, not when cash moves: {accrual accounting}. Cash can lag or lead: customers pay late ({receivables}), stock is bought early ({inventory}), suppliers are paid later ({payables}), and capital expenditure hits cash at once but profit slowly through depreciation. A profitable company can still run out of cash.",
      example:"Brewline earned $315k profit yet its cash fell by $35k: it spent $260k opening shops, repaid $100k of loan and paid $100k in dividends."},
    qs:[
      {t:"mc", q:"A shop sells $10,000 of coffee to a corporate client on account; the client has not yet paid. Effect this month?", opts:["Profit rises $10,000, cash unchanged","Cash rises $10,000, profit unchanged","Both rise $10,000","Neither changes"], a:0, exp:"The sale is earned, so profit counts it. The cash is still a receivable."},
      {t:"tf", q:"A company with rising profits can still run out of cash.", a:true, exp:"Fast growth swallows cash in stock, unpaid invoices and new assets long before the profit arrives as money."},
      {t:"calc", q:"Net income $315k, depreciation $120k, inventory up $20k, receivables up $20k, payables up $30k. Operating cash flow, in $k?", a:425, unit:"$k", exp:"315 + 120 − 20 − 20 + 30 = 425. Add back depreciation; more stock and receivables absorb cash; more payables release it."},
      {t:"mc", q:"Brewline buys $260k of new shop fit-outs this year. How does it hit profit?", opts:["Gradually, through depreciation over the assets' lives","All $260k this year","Never, it is a cash item only","Only when the shops are sold"], a:0, exp:"Cash leaves now; profit takes the hit a slice at a time as the fit-outs wear out."},
      {t:"gap", q:"Counting sales when earned rather than when paid is called ___ accounting.", opts:["accrual","cash","double","deferred"], a:0, exp:"Accrual accounting matches revenue and costs to the period they belong to, not the period cash moves."}
    ]},
  { title:"Key ratios (current ratio, debt-to-equity, return on equity)",
    card:{ idea:"Ratios put the numbers in context.",
      body:"{Current ratio} = current assets ÷ current liabilities: can the company pay its bills due within a year? {Debt-to-equity} = total debt ÷ equity: how much is borrowed versus owned? {Return on equity} (ROE) = net income ÷ equity: how hard is shareholders' money working?",
      example:"Brewline: current ratio 390 ÷ 230 ≈ 1.7. Debt-to-equity 500 ÷ 900 ≈ 0.56. ROE 315 ÷ 900 = 35%. Comfortable, moderately borrowed, very profitable for its owners."},
    qs:[
      {t:"calc", q:"Current assets $600k, current liabilities $400k. Current ratio?", a:1.5, unit:"×", exp:"600 ÷ 400 = 1.5. The company has $1.50 of short-term assets for every $1 of short-term debt."},
      {t:"calc", q:"Net income $315k, equity $900k. Return on equity, in %?", a:35, unit:"%", exp:"315 ÷ 900 = 35%."},
      {t:"mc", q:"A current ratio below 1 suggests:", opts:["Short-term liabilities exceed short-term assets","The company is very profitable","Debt is lower than equity","Revenue is falling"], a:0, exp:"Below 1 means bills due soon outweigh the assets that could pay them. Worth a closer look."},
      {t:"gap", q:"Debt-to-equity = Total debt ÷ ___", opts:["Equity","Revenue","Net income","Total assets"], a:0, exp:"It compares what lenders have put in with what owners have put in."},
      {t:"spot", q:"Tap the figure you divide net income by to get return on equity.", rows:[["Current assets","390"],["Current liabilities","230"],["Bank loan","500"],["Total equity","900"],["Net income","315"]], a:3, exp:"ROE = net income ÷ equity = 315 ÷ 900 = 35%."}
    ]}
  ],
  soon:[] },

{ n:6, title:"The language of business finance", tier:"company", desc:"The words analysts use every day, and what they actually measure.",
  lessons:[
  { title:"Working capital and net working capital",
    card:{ idea:"Working capital is cash stuck in the day-to-day.",
      body:"{Working capital} is money tied up in trading. {Net working capital} (NWC) = current assets − current liabilities. Analysts often strip out cash and debt to get operating NWC: inventory + receivables − payables. Growing NWC absorbs cash; shrinking it releases cash.",
      example:"Brewline: inventory $140k + receivables $100k − payables $230k = operating NWC $10k. Last year it was $0k, so $10k of cash was absorbed by working capital this year."},
    qs:[
      {t:"calc", q:"Inventory $300k, receivables $200k, trade payables $150k. Operating net working capital, in $k?", a:350, unit:"$k", exp:"300 + 200 − 150 = 350."},
      {t:"mc", q:"Customers start paying Brewline 30 days later than before. Effect on cash?", opts:["Receivables rise, so cash is absorbed","Cash rises immediately","No effect, profit is unchanged","Payables fall"], a:0, exp:"Sales are the same but the money arrives later, so more is stuck in receivables."},
      {t:"tf", q:"Paying suppliers later (higher payables) releases cash in the short term.", a:true, exp:"Your suppliers are effectively lending you the money for longer."},
      {t:"gap", q:"Net working capital = Current assets − ___", opts:["Current liabilities","Equity","Long-term debt","Revenue"], a:0, exp:"Short-term assets minus short-term liabilities."},
      {t:"calc", q:"Current assets $390k, current liabilities $230k. Net working capital, in $k?", a:160, unit:"$k", exp:"390 − 230 = 160. That is Brewline's year-end figure."}
    ]},
  { title:"EBIT and EBITDA",
    card:{ idea:"Two profits, before the financing and the accounting.",
      body:"{EBIT} is earnings before interest and tax: operating profit, what the business earns before paying lenders and the taxman. {EBITDA} also adds back {depreciation and amortisation}, the non-cash charges that spread the cost of assets over their lives. EBITDA is a rough proxy for operating cash generation; EBIT is closer to true profit.",
      example:"Brewline: EBITDA $600k. Minus D&A $120k = EBIT $480k. Minus interest $60k = profit before tax $420k."},
    qs:[
      {t:"calc", q:"EBIT $700k, depreciation $150k, amortisation $50k. EBITDA, in $k?", a:900, unit:"$k", exp:"700 + 150 + 50 = 900."},
      {t:"mc", q:"Why do analysts like EBITDA when comparing companies?", opts:["It strips out differences in financing, tax and asset age","It is the most conservative measure of profit","It includes capital expenditure","It equals free cash flow"], a:0, exp:"Two identical shops with different loans and different-aged kit show the same EBITDA. It ignores capex, so it is not free cash flow."},
      {t:"tf", q:"EBITDA is always higher than or equal to EBIT.", a:true, exp:"EBITDA = EBIT + D&A, and D&A cannot be negative."},
      {t:"order", q:"Arrange from largest to smallest for a typical company like Brewline.", items:["EBITDA","EBIT","Profit before tax","Net income"], exp:"Each step deducts something: D&A, then interest, then tax."},
      {t:"gap", q:"EBIT is also known as ___ profit.", opts:["operating","gross","net","retained"], a:0, exp:"It is the profit from operations, before financing costs and tax."}
    ]},
  { title:"Capex vs opex",
    card:{ idea:"Buy an asset or pay a bill: it matters which.",
      body:"{Capital expenditure} (capex) buys assets that last years: shop fit-outs, machines, buildings. It hits cash now but reaches the income statement slowly as depreciation. {Operating expenditure} (opex) is the day-to-day cost of running things: wages, rent, marketing, expensed immediately.",
      example:"Brewline spends $260k fitting out new shops (capex) and $840k on wages, rent and marketing (opex). Only the $840k, plus $120k of depreciation, reduces this year's profit."},
    qs:[
      {t:"match", q:"Match each term to its meaning.", pairs:[["Capex","Spending on assets that last years"],["Opex","Day-to-day running costs"],["Depreciation","Capex spread across the income statement over time"],["Maintenance capex","Spending just to keep existing assets working"]], exp:"Capex builds, opex runs, depreciation is how capex eventually becomes a cost."},
      {t:"mc", q:"Brewline buys a $20k espresso machine expected to last 5 years. This year's profit falls by:", opts:["$4,000 (one year of depreciation)","$20,000","$0","$100,000"], a:0, exp:"$20,000 ÷ 5 years = $4,000 a year of depreciation. The cash left at once; the profit hit is spread."},
      {t:"tf", q:"Paying baristas' wages is capital expenditure.", a:false, exp:"Wages are consumed as they are paid. They are operating expenditure."},
      {t:"spot", q:"Tap the line that is capital expenditure.", rows:[["Barista wages","300"],["Shop rent","240"],["New shop fit-out","260"],["Marketing","60"],["Electricity","40"]], a:2, exp:"A fit-out lasts years, so it is an asset, not an expense of the year."},
      {t:"gap", q:"Capex appears in the ___ section of the cash flow statement.", opts:["investing","operating","financing","equity"], a:0, exp:"Buying long-lived assets is investing in the business."}
    ]}
  ],
  soon:["Depreciation and amortisation","Free cash flow","Leverage and gearing","Enterprise value vs equity value"] }
];

// ===== Brokie curriculum: Units 7-10 (Markets purple, Valuation blue) =====
const UNITS_C = [
{ n:7, title:"Stocks and markets", tier:"markets", desc:"Shares, prices and the market where they trade.",
  lessons:[
  { title:"What a share is",
    card:{ idea:"A share is a slice of a company.",
      body:"A {share} is a slice of ownership in a company. Own 1% of the shares and you own 1% of the business: a claim on 1% of its profits and 1% of whatever is left after debts are paid. {Shareholders} rank last, which is why shares are riskier than bonds but can grow more.",
      example:"Brewline has 1,000,000 shares. Maya owns 10,000, so 1%. If Brewline pays $100k in dividends, Maya receives $1,000."},
    qs:[
      {t:"calc", q:"A company has 500,000 shares and you own 25,000. What percentage do you own?", a:5, unit:"%", exp:"25,000 ÷ 500,000 = 5%."},
      {t:"mc", q:"If a company goes bust, who is paid last?", opts:["Shareholders","Lenders","Suppliers","The tax authority"], a:0, exp:"Owners get whatever is left after every creditor. Often that is nothing. That is the risk they are paid for."},
      {t:"tf", q:"Owning a share gives you a claim on a slice of the company's profits.", a:true, exp:"Profits belong to shareholders, whether paid out as dividends or kept in the business."},
      {t:"calc", q:"Brewline pays total dividends of $100,000 across 1,000,000 shares. Dividend per share, in cents?", a:10, unit:"¢", exp:"$100,000 ÷ 1,000,000 = $0.10 = 10¢ per share."},
      {t:"gap", q:"A share represents part-___ of a company.", opts:["ownership","lending","employment","insurance"], a:0, exp:"Lending is what bondholders do. Shareholders own."}
    ]},
  { title:"Market capitalisation",
    card:{ idea:"Market cap is the market's price tag for a company.",
      body:"{Market capitalisation} (market cap) is the stock market's price tag for all of a company's equity: share price × number of shares. It is what buying every share would cost at today's price. Large-cap, mid-cap and small-cap simply sort companies by this number.",
      example:"Brewline has 1,000,000 shares trading at $4.50. Market cap = 1,000,000 × $4.50 = $4.5m. If the price rises to $5, market cap is $5m."},
    qs:[
      {t:"calc", q:"2,000,000 shares at $3.25 each. Market cap, in $?", a:6500000, unit:"$", exp:"2,000,000 × $3.25 = $6,500,000."},
      {t:"mc", q:"Firm X: share price $10, 50m shares. Firm Y: share price $100, 2m shares. Which is bigger by market cap?", opts:["Firm X ($500m vs $200m)","Firm Y, because its share price is higher","They are equal","Cannot tell"], a:0, exp:"$10 × 50m = $500m beats $100 × 2m = $200m. Share price alone says nothing about size."},
      {t:"tf", q:"A higher share price always means a bigger company.", a:false, exp:"Size depends on price times the number of shares. A $1 share with a billion shares is a $1bn company."},
      {t:"gap", q:"Market cap = Share price × ___", opts:["Number of shares","Net income","Revenue","Dividends"], a:0, exp:"Price per slice times the number of slices."},
      {t:"slider", q:"Market cap $4.5m with 1,000,000 shares. The company issues 500,000 new shares at $4.50. New market cap, in $m?", min:4, max:8, step:0.25, a:6.75, tol:0.3, unit:"$m", exp:"1,500,000 shares × $4.50 = $6.75m. More slices at the same price."}
    ]},
  { title:"Bid, ask and spread",
    card:{ idea:"Every market has two prices.",
      body:"Every market has two prices. The {bid} is the highest price a buyer will pay; the {ask} (or offer) is the lowest a seller will accept. The gap is the {spread}: a trading cost that goes to {market makers}, dealers who stand ready to buy and sell. Busy shares have tiny spreads.",
      example:"Brewline: bid $4.48, ask $4.52. Spread 4¢, or 0.9% of $4.50. Buy at $4.52 and sell at once at $4.48: you lose 4¢ a share before any price move."},
    qs:[
      {t:"calc", q:"Bid $9.90, ask $10.10. What is the spread, in cents?", a:20, unit:"¢", exp:"$10.10 − $9.90 = $0.20 = 20¢."},
      {t:"mc", q:"You want to buy immediately. Which price do you pay?", opts:["The ask","The bid","The midpoint","Yesterday's close"], a:0, exp:"To buy now you take the seller's price: the ask. To sell now you accept the bid."},
      {t:"tf", q:"A wider spread means it is cheaper to trade a share.", a:false, exp:"The spread is a round-trip cost. Wider means more expensive."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Bid","Highest price a buyer will pay"],["Ask","Lowest price a seller will accept"],["Spread","Difference between ask and bid"],["Market maker","Dealer quoting both prices"]], exp:"Bid below, ask above, spread between, market maker in the middle."},
      {t:"calc", q:"Bid $1.98, ask $2.02. Spread as a % of the $2.00 midpoint?", a:2, unit:"%", exp:"Spread 4¢ ÷ $2.00 = 2%."}
    ]}
  ],
  soon:["Dividends and buybacks","P/E and EV/EBITDA multiples","Indices","IPOs"] },

{ n:8, title:"Fixed income", tier:"markets", desc:"Bonds: the loans you can buy, and why their prices move when rates do.",
  lessons:[
  { title:"What a bond is (face value, coupon, maturity)",
    card:{ idea:"A bond is a loan sliced into pieces you can buy.",
      body:"A {bond} is a loan you make to a government or company, sliced into tradeable pieces. It has a {face value} (par), the amount repaid at {maturity}; a {coupon}, the fixed interest paid each year as a % of face value; and a maturity date. Bondholders are paid before shareholders.",
      example:"A Brewline bond: face value $1,000, 5% coupon, 10-year maturity. You receive $50 a year for ten years, then your $1,000 back: $1,500 in total."},
    qs:[
      {t:"calc", q:"Face value $2,000, coupon 4%. Annual coupon payment, in $?", a:80, unit:"$", exp:"4% × $2,000 = $80 a year."},
      {t:"match", q:"Match each bond term to its meaning.", pairs:[["Face value","Amount repaid at maturity"],["Coupon","Fixed annual interest payment"],["Maturity","Date the loan is repaid"],["Issuer","The borrower who sells the bond"]], exp:"The issuer borrows the face value, pays the coupon each year and repays at maturity."},
      {t:"tf", q:"Bondholders are paid before shareholders if a company fails.", a:true, exp:"Lenders rank ahead of owners. That is why bonds are safer than shares in the same company."},
      {t:"calc", q:"$1,000 bond, 5% coupon, 10 years. Total cash received over its life, including repayment, in $?", a:1500, unit:"$", exp:"10 × $50 coupons = $500, plus $1,000 face value = $1,500."},
      {t:"gap", q:"A bond's coupon is quoted as a percentage of its ___ value.", opts:["face","market","book","net"], a:0, exp:"The coupon is fixed against face value, whatever the bond later trades for."}
    ]},
  { title:"Why bond prices and yields move in opposite directions",
    card:{ idea:"Fixed coupon, moving price, so the yield moves too.",
      body:"A bond's coupon is fixed, but its price can move. The {current yield} is coupon ÷ price. If new bonds pay more, nobody wants your old 5% bond at full price, so its price falls until its yield matches. When rates fall, old high-coupon bonds gain value.",
      example:"$50 coupon on a $1,000 bond = 5% yield. Rates rise to 6.25%: the price falls to $800 (50 ÷ 800 = 6.25%). Rates fall to 4%: the price rises to $1,250."},
    qs:[
      {t:"calc", q:"A bond pays $60 a year and trades at $1,200. Current yield, in %?", a:5, unit:"%", exp:"$60 ÷ $1,200 = 5%."},
      {t:"mc", q:"Interest rates rise. What happens to the price of existing fixed-coupon bonds?", opts:["It falls","It rises","Unchanged, the coupon is fixed","It doubles"], a:0, exp:"New bonds pay more, so old ones must get cheaper to offer a competitive yield."},
      {t:"tf", q:"If a bond's price falls, its yield rises.", a:true, exp:"Same coupon divided by a smaller price gives a bigger percentage."},
      {t:"slider", q:"A $1,000 bond pays $40 a year. Market yields move to 8%. Roughly what price gives it an 8% current yield?", min:300, max:1200, step:10, a:500, tol:40, unit:"$", exp:"$40 ÷ 8% = $500. The price halves so the fixed $40 is worth 8%."},
      {t:"gap", q:"Current yield = Annual coupon ÷ ___", opts:["Price","Face value","Maturity","Inflation"], a:0, exp:"Coupon over face value is the coupon rate; coupon over price is the current yield."}
    ]},
  { title:"Yield to maturity",
    card:{ idea:"YTM is the whole return, coupons and price change together.",
      body:"{Yield to maturity} (YTM) is your total annual return if you buy a bond today and hold it to maturity: coupons plus the gain or loss from today's price to face value. Buy below face value (at a {discount|bond discount}) and YTM beats the coupon; above (at a {premium|bond premium}) it falls short.",
      example:"A one-year $1,000 bond, 5% coupon, trades at $950. In a year you get $1,050. YTM: 1,050 ÷ 950 − 1 ≈ 10.5%, far above the coupon."},
    qs:[
      {t:"mc", q:"A bond trades below its face value. Its yield to maturity is:", opts:["Higher than its coupon rate","Lower than its coupon rate","Equal to its coupon rate","Zero"], a:0, exp:"You collect the coupon and a gain when the discounted price is repaid at face value."},
      {t:"calc", q:"One-year bond, face value $1,000, 4% coupon, price $960. Yield to maturity, in % (one decimal)?", a:8.33, unit:"%", exp:"You pay $960 and receive $1,040. 1,040 ÷ 960 − 1 = 8.3%."},
      {t:"tf", q:"Yield to maturity assumes you hold the bond until it is repaid.", a:true, exp:"Sell early and your actual return depends on the price you get that day."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Discount","Price below face value"],["Premium","Price above face value"],["Par","Price equal to face value"],["Yield to maturity","Total annual return if held to repayment"]], exp:"Discount below, premium above, par on the nose."},
      {t:"gap", q:"A bond bought at a ___ has a yield to maturity below its coupon rate.", opts:["premium","discount","par","loss"], a:0, exp:"Pay more than face value and you take a small loss at maturity, which drags the total return below the coupon."}
    ]}
  ],
  soon:["Duration and interest-rate risk","Credit ratings and spreads","Government vs corporate bonds","The yield curve"] },

{ n:9, title:"Derivatives", tier:"markets", desc:"Contracts about prices: forwards, futures and options, without the fear.",
  lessons:[
  { title:"What a derivative is",
    card:{ idea:"A derivative is a promise about a price.",
      body:"A {derivative} is a contract whose value depends on (derives from) something else: a share, a commodity, an interest rate or a currency, called the {underlying}. You do not own the underlying; you own a promise about its price. Derivatives are used to {hedge} (reduce risk) or to {speculate} (bet).",
      example:"A coffee roaster agrees today to buy beans in six months at $3,000 a tonne. If beans rise to $3,500, the contract is worth $500 a tonne to the roaster."},
    qs:[
      {t:"mc", q:"The asset a derivative's value depends on is called the:", opts:["Underlying","Premium","Collateral","Coupon"], a:0, exp:"Under-lying: it sits beneath the contract and drives its value."},
      {t:"tf", q:"Buying a derivative on a share means you own that share.", a:false, exp:"You own a contract linked to the share's price, not the share, its vote or its dividend."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Derivative","Contract whose value comes from another asset"],["Underlying","The asset the contract refers to"],["Hedging","Using a contract to reduce risk"],["Speculating","Using a contract to bet on price moves"]], exp:"Same contract, two motives: protection or a wager."},
      {t:"calc", q:"You lock in buying 10 tonnes of beans at $3,000. The market price at delivery is $3,400. Gain on the contract, in $?", a:4000, unit:"$", exp:"$400 a tonne saved × 10 tonnes = $4,000."},
      {t:"gap", q:"Derivatives are commonly used either to hedge or to ___.", opts:["speculate","depreciate","amortise","diversify"], a:0, exp:"Hedgers reduce a risk they already have; speculators take one on."}
    ]},
  { title:"Forwards and futures",
    card:{ idea:"Lock in today the price you will pay tomorrow.",
      body:"A {forward} is a private deal to buy or sell an asset at a set price on a future date. A {future} is a standardised forward traded on an exchange, which guarantees both sides and settles gains and losses daily ({marking to market}). Buyers gain if prices rise; sellers if they fall.",
      example:"Brewline agrees a forward to buy milk at $1.00 a litre in three months. Milk hits $1.20: it saves 20¢ a litre. At $0.90: it overpays by 10¢."},
    qs:[
      {t:"mc", q:"The key difference between a forward and a future is that a future is:", opts:["Standardised and exchange-traded","Always for currencies","Settled only at maturity","Free of any obligation"], a:0, exp:"Forwards are private and bespoke; futures are standard contracts with an exchange standing between buyer and seller."},
      {t:"calc", q:"You sell a forward on 1,000 barrels at $80. At maturity the price is $70. Your gain, in $?", a:10000, unit:"$", exp:"You sell at $80 what is worth $70: $10 a barrel × 1,000 = $10,000."},
      {t:"tf", q:"Futures gains and losses are usually settled daily.", a:true, exp:"Marking to market moves cash every day, so losses cannot pile up unseen."},
      {t:"mc", q:"Who gains when the market price ends above the agreed forward price?", opts:["The buyer of the forward","The seller of the forward","Both equally","Neither, the price is locked"], a:0, exp:"The buyer pays the lower agreed price for something now worth more."},
      {t:"gap", q:"Daily settlement of futures gains and losses is called marking to ___.", opts:["market","model","maturity","margin"], a:0, exp:"Positions are revalued at the market price each day and the difference changes hands."}
    ]},
  { title:"Call options",
    card:{ idea:"A call is the right, not the duty, to buy.",
      body:"A {call option} gives the right, but not the obligation, to buy an asset at a fixed {strike price} before an expiry date. You pay a {premium|option premium} for this right. If the price ends above the strike, you exercise and keep the difference minus the premium; if not, you let it lapse and lose only the premium.",
      example:"Call on Brewline, strike $5, premium 50¢. Share at $6: exercise, gain $1, net 50¢. Share at $4.50: lapse, lose 50¢. Break-even $5.50."},
    qs:[
      {t:"calc", q:"Call option, strike $20, premium $2. The share ends at $26. Net profit per share, in $?", a:4, unit:"$", exp:"$26 − $20 = $6 gain, minus $2 premium = $4."},
      {t:"mc", q:"The most a call option buyer can lose is:", opts:["The premium paid","The strike price","Unlimited","The share price"], a:0, exp:"If the share falls, you simply do not exercise. The premium is gone; nothing else."},
      {t:"calc", q:"Strike $50, premium $3. Break-even share price at expiry, in $?", a:53, unit:"$", exp:"Strike + premium = $53. Above that you make money."},
      {t:"tf", q:"A call option obliges you to buy the share at expiry.", a:false, exp:"That is the point of an option: a right, not an obligation. Futures oblige; options do not."},
      {t:"slider", q:"Call, strike $10, premium $1. The share ends at $10.50. Net profit or loss per share, in $?", min:-2, max:2, step:0.1, a:-0.5, tol:0.15, unit:"$", exp:"Worth 50¢ at expiry, cost $1: a 50¢ loss. Exercising still beats letting the whole premium go."}
    ]}
  ],
  soon:["Put options","Option payoff diagrams","Swaps","Hedging vs speculating"] },

{ n:10, title:"Valuation fundamentals", tier:"valuation", desc:"Turn future cash into a value today, and price Brewline like a professional.",
  lessons:[
  { title:"Discounting cash flows",
    card:{ idea:"Money later is worth less than money now.",
      body:"$100 next year is worth less than $100 today, because today's money could be invested to earn a return. {Discounting} reverses compounding: divide a future amount by (1 + rate) ^ years to get its {present value} (PV). The {discount rate} reflects both the wait and the risk.",
      example:"$1,100 due in one year at a 10% discount rate: PV = 1,100 ÷ 1.10 = $1,000. $1,210 due in two years: PV = 1,210 ÷ 1.21 = $1,000."},
    qs:[
      {t:"calc", q:"What is the present value of $500 due in one year at a 25% discount rate?", a:400, unit:"$", exp:"$500 ÷ 1.25 = $400."},
      {t:"calc", q:"Present value of $1,331 due in 3 years at 10%?", a:1000, unit:"$", exp:"$1,331 ÷ 1.1 ÷ 1.1 ÷ 1.1 = $1,000. The mirror image of compounding."},
      {t:"mc", q:"If the discount rate rises, the present value of a future cash flow:", opts:["Falls","Rises","Is unchanged","Becomes negative"], a:0, exp:"A bigger divisor gives a smaller answer. Riskier or costlier money makes the future worth less today."},
      {t:"tf", q:"Discounting is the reverse of compounding.", a:true, exp:"Compounding grows today's money forward; discounting shrinks future money back."},
      {t:"gap", q:"Present value = Future value ÷ (1 + rate) ^ ___", opts:["years","rate","risk","cash"], a:0, exp:"One division by (1 + rate) for every year you have to wait."}
    ]},
  { title:"NPV and IRR",
    card:{ idea:"NPV says how much value; IRR says what return.",
      body:"{Net present value} (NPV) adds up the present values of all a project's cash flows, including the upfront cost. Positive NPV: the project creates value at that discount rate. The {internal rate of return} (IRR) is the discount rate at which NPV is exactly zero: the project's own break-even return.",
      example:"Brewline opens a kiosk for $1,000 that returns $1,200 in one year. At 10%: NPV = 1,200 ÷ 1.1 − 1,000 = $90.91. IRR: 1,200 ÷ 1,000 − 1 = 20%."},
    qs:[
      {t:"calc", q:"Invest $2,000 today and receive $2,420 in one year. Discount rate 10%. NPV, in $?", a:200, unit:"$", exp:"$2,420 ÷ 1.1 = $2,200. $2,200 − $2,000 = $200."},
      {t:"calc", q:"Invest $5,000 and receive $6,000 in one year. IRR, in %?", a:20, unit:"%", exp:"6,000 ÷ 5,000 − 1 = 20%. At a 20% discount rate the NPV is exactly zero."},
      {t:"mc", q:"A project's NPV is negative at the company's discount rate. This means:", opts:["It earns less than the required return","It loses money in cash terms","Its IRR is above the discount rate","It should be sold immediately"], a:0, exp:"Negative NPV can still mean positive cash; it just does not earn enough to justify the risk and the wait."},
      {t:"tf", q:"IRR is the discount rate at which NPV equals zero.", a:true, exp:"That is the definition. Compare IRR with the required return to judge a project."},
      {t:"slider", q:"Invest $1,000, receive $1,150 in one year. IRR, in %?", min:0, max:40, step:1, a:15, tol:2, unit:"%", exp:"1,150 ÷ 1,000 − 1 = 15%."}
    ]},
  { title:"WACC",
    card:{ idea:"The blended cost of the money a company uses.",
      body:"Companies are funded by debt and equity, each with a cost: lenders want interest ({cost of debt}), shareholders want a return for their risk ({cost of equity}). The {weighted average cost of capital} (WACC) blends them by share of funding, using the after-tax cost of debt because interest is tax-deductible.",
      example:"Brewline: 40% debt at 6% (after 25% tax: 4.5%) and 60% equity at 10%. WACC = 0.4 × 4.5% + 0.6 × 10% = 1.8% + 6% = 7.8%."},
    qs:[
      {t:"calc", q:"50% debt at 4% after tax, 50% equity at 12%. WACC, in %?", a:8, unit:"%", exp:"0.5 × 4% + 0.5 × 12% = 2% + 6% = 8%."},
      {t:"mc", q:"Why is the cost of debt taken after tax in WACC?", opts:["Interest payments are tax-deductible","Lenders pay the company's tax","Debt is risk-free","Tax only applies to equity"], a:0, exp:"Interest reduces taxable profit, so the government effectively pays part of it. Dividends get no such break."},
      {t:"calc", q:"Pre-tax cost of debt 8%, tax rate 25%. After-tax cost of debt, in %?", a:6, unit:"%", exp:"8% × (1 − 0.25) = 6%."},
      {t:"tf", q:"Equity is usually a cheaper source of funding than debt.", a:false, exp:"Shareholders bear more risk and get no tax break, so they demand a higher return. Equity is the expensive money."},
      {t:"slider", q:"30% debt at 5% after tax, 70% equity at 11%. WACC, in % (one decimal)?", min:5, max:12, step:0.1, a:9.2, tol:0.3, unit:"%", exp:"0.3 × 5% + 0.7 × 11% = 1.5% + 7.7% = 9.2%."}
    ]}
  ],
  soon:["Building a simple DCF","Comparable companies","Valuing Brewline: putting it all together"] }
];

// ===== Brokie curriculum: Units 11-17 (new courses) =====
const UNITS_D = [
{ n:11, title:"Financial modelling", tier:"valuation", desc:"Turn a handful of assumptions into a forecast you can defend.",
  lessons:[
  { title:"What a financial model is",
    card:{ idea:"A model is a machine for asking 'what if?'",
      body:"A {financial model} is a spreadsheet that forecasts a company's future from a small set of {assumptions}: growth, margins, investment. Good models run one way: inputs feed calculations, which feed outputs. A {three-statement model} links the income statement, balance sheet and cash flow statement, so a change anywhere flows everywhere.",
      example:"Change Brewline's revenue growth from 10% to 15% and a linked model updates profit, cash and the balance sheet in one go. One input, every consequence."},
    qs:[
      {t:"order", q:"Put the parts of a well-built model in the order data flows through it.", items:["Assumptions (inputs)","Calculations","Outputs and charts"], exp:"Inputs drive calculations, and calculations drive outputs. Never type a number straight into an output."},
      {t:"mc", q:"What makes a three-statement model 'linked'?", opts:["A change in one statement flows through to the other two","All three statements sit on one tab","It uses the same font throughout","Each statement is forecast separately"], a:0, exp:"Net income feeds retained earnings and the cash flow; closing cash feeds the balance sheet. Change one and the others move."},
      {t:"tf", q:"A model is only as good as its assumptions.", a:true, exp:"Perfect formulas on top of unrealistic growth or margins give precise-looking nonsense."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Assumption","An input you choose, like a growth rate"],["Output","A result the model calculates"],["Scenario","A full set of assumptions, e.g. a downside case"],["Hard-code","A number typed in where a formula should be"]], exp:"Assumptions in, outputs out, scenarios to test them. Hard-codes are the classic modelling sin."},
      {t:"gap", q:"Testing a model with a pessimistic set of assumptions is called ___ analysis.", opts:["scenario","ratio","variance","trend"], a:0, exp:"Scenario analysis swaps whole sets of assumptions (base, upside, downside) to see the range of outcomes."}
    ]},
  { title:"Forecasting revenue",
    card:{ idea:"Forecast the drivers, not the total.",
      body:"Rather than guessing next year's revenue, good models build it from {forecast drivers}: things you can reason about. For a coffee chain, number of shops × revenue per shop. For an app, users × price × months. Each driver gets its own {growth rate}, so you can see exactly which assumption the forecast depends on.",
      example:"Brewline: 12 shops × $200k = $2,400k revenue. Next year: 14 shops × $205k = $2,870k, growth of about 20%. Most of it comes from new shops, not higher sales per shop."},
    qs:[
      {t:"calc", q:"Revenue grows from $2,400k to $2,880k. Growth rate, in %?", a:20, unit:"%", exp:"2,880 ÷ 2,400 − 1 = 20%."},
      {t:"calc", q:"A chain will have 20 shops making $150k each. Forecast revenue, in $k?", a:3000, unit:"$k", exp:"20 × $150k = $3,000k."},
      {t:"mc", q:"Why build revenue from drivers like shops × sales per shop?", opts:["You can see and challenge each assumption","It always gives a higher forecast","Auditors require it","It removes all uncertainty"], a:0, exp:"Drivers make the forecast transparent. It is far easier to push back on '14 new shops' than on one big number."},
      {t:"slider", q:"Revenue of $1,000k grows 10% a year for two years. Revenue in year 2, in $k?", min:1000, max:1500, step:5, a:1210, tol:10, unit:"$k", exp:"1,000 × 1.1 × 1.1 = $1,210k. Growth compounds, just like interest."},
      {t:"tf", q:"Brewline's growth from $2,400k to $2,870k comes mostly from higher sales per shop.", a:false, exp:"Shops rose from 12 to 14 (about 17%); sales per shop rose only from $200k to $205k (2.5%)."}
    ]}
  ],
  soon:["Linking the three statements","Scenarios and sensitivities","Building a DCF in a spreadsheet"] },

{ n:12, title:"Deals and dealmakers", tier:"ib", desc:"What investment banks do, and how one company buys another.",
  lessons:[
  { title:"What investment banks do",
    card:{ idea:"Investment banks are matchmakers for money.",
      body:"{Investment banks} help companies and governments raise money and do deals. {M&A advisory} bankers advise on buying and selling companies. {Equity capital markets} (ECM) teams help companies sell new shares, as in an IPO. {Debt capital markets} (DCM) teams help them issue bonds. {Sales and trading} desks buy and sell securities for investors. Banks are paid mostly in fees.",
      example:"Brewline raises $2m by selling new shares. Its bank charges a 3% fee: $60,000 for organising the sale and finding the buyers."},
    qs:[
      {t:"calc", q:"A bank advises on a $500m acquisition for a 1% fee. Fee, in $m?", a:5, unit:"$m", exp:"1% × $500m = $5m."},
      {t:"mc", q:"Which team helps a company sell new shares to investors?", opts:["Equity capital markets","Debt capital markets","Sales and trading","Retail banking"], a:0, exp:"ECM handles share issues such as IPOs. DCM does the same job for bonds."},
      {t:"match", q:"Match each team to what it does.", pairs:[["M&A advisory","Advises on buying and selling companies"],["ECM","Helps companies issue shares"],["DCM","Helps companies issue bonds"],["Sales and trading","Buys and sells securities for investors"]], exp:"Advice, shares, bonds and trading: the four classic investment banking businesses."},
      {t:"tf", q:"An investment bank's main business is taking deposits from the public.", a:false, exp:"Taking deposits and lending is retail and commercial banking. Investment banks earn fees for advice, issuing and trading."},
      {t:"gap", q:"A bank that helps a company issue new bonds works in ___ capital markets.", opts:["debt","equity","money","private"], a:0, exp:"Bonds are debt, so it is debt capital markets (DCM)."}
    ]},
  { title:"Mergers and acquisitions",
    card:{ idea:"Buyers pay a premium for control.",
      body:"In an {acquisition} one company buys another; in a {merger} two combine into one. To win control, the buyer usually pays a {takeover premium} over the target's share price. It justifies that premium with {synergies}: cost savings or extra revenue that exist only once the businesses are combined.",
      example:"Brewline's shares trade at $4.50. A rival offers $5.40 a share, a 20% premium, valuing its 1,000,000 shares at $5.4m. It expects $300k a year of cost synergies from sharing roasting and head office."},
    qs:[
      {t:"calc", q:"A target trades at $10. The buyer offers $12. Takeover premium, in %?", a:20, unit:"%", exp:"($12 − $10) ÷ $10 = 20%."},
      {t:"calc", q:"The offer is $6 a share for 2,000,000 shares. Equity value of the deal, in $m?", a:12, unit:"$m", exp:"2,000,000 × $6 = $12,000,000, or $12m."},
      {t:"mc", q:"Synergies are best described as:", opts:["Extra value created only by combining the two companies","The fee paid to the advising bank","The target's current profit","The premium paid to shareholders"], a:0, exp:"Shared costs, cross-selling and scale benefits that neither company could get alone."},
      {t:"tf", q:"Target shareholders usually receive a premium over the undisturbed share price.", a:true, exp:"Owners will not hand over control for less than the market already pays, so buyers typically offer a premium."},
      {t:"gap", q:"When one company buys another, it is called an ___.", opts:["acquisition","IPO","dividend","audit"], a:0, exp:"The buyer acquires the target. A merger is when two combine into a new whole."}
    ]}
  ],
  soon:["Accretion and dilution","Cash vs share deals","How a sale process runs","Fairness opinions"] },

{ n:13, title:"Private markets", tier:"pe", desc:"How private equity funds buy, grow and sell companies.",
  lessons:[
  { title:"How private equity works",
    card:{ idea:"Buy, improve, sell. Then hand the money back.",
      body:"{Private equity} firms raise a fund from investors called {limited partners} (LPs), such as pension funds. The firm, the {general partner} (GP), buys companies, works to improve them and sells them, usually within three to seven years. GPs typically earn a yearly {management fee} of about 2% and {carried interest} of about 20% of profits: '{2 and 20}'.",
      example:"A $500m fund charges a 2% management fee: $10m a year. If it turns $500m into $800m, the $300m profit gives the GP $60m of carried interest (ignoring hurdles)."},
    qs:[
      {t:"calc", q:"A $1bn fund charges a 2% management fee. Yearly fee, in $m?", a:20, unit:"$m", exp:"2% × $1,000m = $20m."},
      {t:"calc", q:"A fund makes $300m of profit. Carried interest at 20%, in $m?", a:60, unit:"$m", exp:"20% × $300m = $60m. Real funds usually pay carry only above a minimum 'hurdle' return."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Limited partner","Investor who puts money into the fund"],["General partner","Firm that runs the fund and picks deals"],["Management fee","Yearly fee, often about 2%"],["Carried interest","GP's share of profits, often about 20%"]], exp:"LPs supply the money, the GP supplies the work, and fees plus carry pay the GP."},
      {t:"tf", q:"Limited partners make the day-to-day investment decisions.", a:false, exp:"LPs are largely passive. The general partner picks, runs and sells the investments."},
      {t:"mc", q:"How long does a private equity firm typically own a company?", opts:["About three to seven years","A few weeks","Forever","Exactly one year"], a:0, exp:"Long enough to make changes, short enough to return money to LPs within the fund's life."}
    ]},
  { title:"Leveraged buyouts",
    card:{ idea:"Borrow to buy, pay down debt, sell for more.",
      body:"In a {leveraged buyout} (LBO) the buyer funds a large part of the price with debt, repays it from the company's cash flows and sells later. Because most of the price was borrowed, any rise in value lands on a small slice of equity, which magnifies returns, and losses. Returns are measured as {MOIC} (multiple on invested capital) and {IRR}.",
      example:"Buy a company for $10m: $4m equity, $6m debt. Five years later, sell for $14m with debt cut to $2m. Equity is now $12m: MOIC 12 ÷ 4 = 3.0×, an IRR of about 25% a year."},
    qs:[
      {t:"calc", q:"You invest $50m of equity and receive $125m at exit. MOIC?", a:2.5, unit:"×", exp:"$125m ÷ $50m = 2.5×."},
      {t:"calc", q:"A company is bought for $20m, 60% funded by debt. How much equity is needed, in $m?", a:8, unit:"$m", exp:"Debt is 60% × $20m = $12m, so equity is $20m − $12m = $8m."},
      {t:"mc", q:"Why does more debt usually boost the equity return in an LBO?", opts:["Gains accrue to a smaller equity cheque","Debt is free","Lenders share the profits","Tax disappears"], a:0, exp:"Lenders get a fixed return. Everything above that belongs to the equity, so a smaller cheque earns a bigger multiple."},
      {t:"tf", q:"Leverage also magnifies losses if the company's value falls.", a:true, exp:"The debt still has to be repaid in full, so a fall in value hits the equity first and hardest."},
      {t:"slider", q:"An investment doubles (2.0×) over five years. Roughly what IRR is that, in % a year?", min:5, max:30, step:0.5, a:14.9, tol:1.5, unit:"%", exp:"2^(1/5) − 1 ≈ 14.9% a year. Doubling in five years is about 15%."}
    ]}
  ],
  soon:["Venture capital and start-ups","Value creation plans","Exit routes","Fund returns and the J-curve"] },

{ n:14, title:"Credit analysis", tier:"credit", desc:"How lenders decide who to lend to, and what they watch afterwards.",
  lessons:[
  { title:"How lenders assess credit",
    card:{ idea:"A lender's question: will I get my money back?",
      body:"{Credit analysis} asks one question: will the borrower repay, on time and in full? Lenders use the {five Cs of credit}: character (track record), capacity (cash flow to pay interest and repay), capital (the owners' own stake), {collateral} (assets pledged) and conditions (the economy and the loan terms). A lender earns only interest, so it cares far more about the downside than the upside.",
      example:"Brewline asks for a $500k loan. The bank checks that EBITDA of $600k comfortably covers interest and that owners have $900k of equity in the business, then takes a charge over its shops, making it a {secured loan}."},
    qs:[
      {t:"match", q:"Match each C of credit to its meaning.", pairs:[["Capacity","Cash flow available to repay"],["Capital","The owners' own money at risk"],["Collateral","Assets pledged to the lender"],["Character","The borrower's track record"]], exp:"Capacity repays the loan, capital and collateral protect the lender, and character predicts behaviour."},
      {t:"mc", q:"Which of the five Cs is mainly about cash flow to make repayments?", opts:["Capacity","Collateral","Character","Conditions"], a:0, exp:"Capacity: can the business generate enough cash to pay interest and repay the loan?"},
      {t:"tf", q:"If a borrower's profits triple, the lender's return triples too.", a:false, exp:"Lenders receive the agreed interest only. They do not share the upside, which is why they focus on avoiding losses."},
      {t:"mc", q:"A loan backed by specific assets the lender can claim on default is:", opts:["A secured loan","An unsecured loan","An equity investment","A dividend"], a:0, exp:"Secured means collateral backs it. If the borrower defaults, the lender can take and sell those assets."},
      {t:"gap", q:"Assets pledged to a lender as security are called ___.", opts:["collateral","capital","covenants","coupons"], a:0, exp:"Collateral reduces the lender's loss if the borrower cannot pay."}
    ]},
  { title:"Credit metrics and covenants",
    card:{ idea:"Two ratios tell a lender most of the story.",
      body:"{Net leverage} = net debt ÷ EBITDA: how many years of earnings it would take to clear the debt. {Interest cover} = EBIT ÷ interest: how many times profit covers the interest bill. Loan agreements contain {covenants}, promises such as keeping leverage below 3.0×. Breaking one lets the lender renegotiate or demand repayment.",
      example:"Brewline: net debt $350k ÷ EBITDA $600k ≈ 0.6× leverage, and interest cover is 480 ÷ 60 = 8×. Against a 3.0× leverage covenant, it has plenty of headroom."},
    qs:[
      {t:"calc", q:"Net debt $900k, EBITDA $300k. Net leverage?", a:3, unit:"×", exp:"900 ÷ 300 = 3.0×: three years of EBITDA to clear the debt."},
      {t:"calc", q:"EBIT $240k, interest $60k. Interest cover?", a:4, unit:"×", exp:"240 ÷ 60 = 4×."},
      {t:"slider", q:"Debt $2m, cash $0.5m, EBITDA $0.5m. Net leverage, in ×?", min:0, max:5, step:0.1, a:3, tol:0.2, unit:"×", exp:"Net debt = $2m − $0.5m = $1.5m. $1.5m ÷ $0.5m = 3.0×."},
      {t:"tf", q:"Higher leverage generally means more risk for the lender.", a:true, exp:"More debt per dollar of earnings leaves less room if profits fall."},
      {t:"mc", q:"A company breaks its leverage covenant. What usually happens?", opts:["The lender can renegotiate terms or demand repayment","Nothing, covenants are only guidelines","The company's shares are cancelled","Interest stops being charged"], a:0, exp:"A breach is a default under the loan agreement, so the lender can reprice, tighten terms or call the loan."}
    ]}
  ],
  soon:["Loan structures and seniority","Covenants in practice","Default and recovery","Private credit"] },

{ n:15, title:"Building portfolios", tier:"wealth", desc:"Mix assets to fit a goal, then judge the results fairly.",
  lessons:[
  { title:"Asset allocation",
    card:{ idea:"The mix matters more than the picks.",
      body:"{Asset allocation} is how a portfolio is split between asset classes such as shares, bonds and cash. It sets most of the ride, so it should fit your goal, {time horizon} and {risk tolerance}. A classic mix is the {60/40 portfolio}: 60% shares, 40% bonds. As prices move the mix drifts, and {rebalancing} brings it back.",
      example:"$100k at 60/40: $60k shares, $40k bonds. Shares rise to $75k: the total is $115k and shares are now 65%. Selling $6k of shares and buying bonds restores 60/40 ($69k and $46k)."},
    qs:[
      {t:"calc", q:"$50,000 invested 70% shares, 30% bonds. How much is in shares, in $?", a:35000, unit:"$", exp:"70% × $50,000 = $35,000."},
      {t:"calc", q:"Shares $100k, bonds $20k. What share of the portfolio is in shares, in %?", a:83.33, unit:"%", exp:"100 ÷ 120 ≈ 83.3%."},
      {t:"mc", q:"Rebalancing means:", opts:["Trading back to your target mix after prices drift","Moving everything into cash","Buying whatever rose most","Changing your goal every month"], a:0, exp:"It sells some of what has grown and buys what has lagged, keeping risk where you chose it."},
      {t:"tf", q:"A longer time horizon usually allows a bigger share of equities.", a:true, exp:"More years give more time to recover from falls, so more risk can be taken for higher expected returns."},
      {t:"gap", q:"How a portfolio is split between shares, bonds and cash is its asset ___.", opts:["allocation","class","turnover","yield"], a:0, exp:"Asset allocation is the single biggest driver of a portfolio's long-run behaviour."}
    ]},
  { title:"Measuring risk-adjusted return",
    card:{ idea:"Return per unit of risk is the fair scorecard.",
      body:"A higher return is not better if it came with far more risk. The {Sharpe ratio} = (return − {risk-free rate}) ÷ {volatility}: how much extra return you earned for each unit of risk taken. Managers are also judged against a {benchmark}, such as a market index, and beating it is called {alpha}.",
      example:"Fund A returned 10% with 15% volatility; Fund B returned 8% with 6%. With a 4% risk-free rate, A's Sharpe ratio is (10 − 4) ÷ 15 = 0.4 and B's is (8 − 4) ÷ 6 ≈ 0.67. B earned more per unit of risk."},
    qs:[
      {t:"calc", q:"Return 12%, risk-free rate 2%, volatility 20%. Sharpe ratio?", a:0.5, unit:"", exp:"(12 − 2) ÷ 20 = 0.5."},
      {t:"mc", q:"Fund X has a Sharpe ratio of 0.3 and Fund Y 0.9. Which delivered more return per unit of risk?", opts:["Fund Y","Fund X","They are equal","Cannot tell without fees"], a:0, exp:"A higher Sharpe ratio means more excess return for each unit of volatility."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Benchmark","The index a fund is compared with"],["Alpha","Return above the benchmark"],["Volatility","How much returns swing"],["Risk-free rate","Return on a near-riskless asset"]], exp:"The yardstick, the outperformance, the bumpiness and the baseline."},
      {t:"tf", q:"The fund with the highest return is always the best-managed fund.", a:false, exp:"It may simply have taken far more risk. Risk-adjusted measures like the Sharpe ratio level the field."},
      {t:"gap", q:"Sharpe ratio = (Return − risk-free rate) ÷ ___", opts:["volatility","benchmark","fees","inflation"], a:0, exp:"Dividing by volatility turns raw excess return into return per unit of risk."}
    ]}
  ],
  soon:["ISAs, pensions and tax wrappers","Active vs passive investing","Behavioural biases","Planning for life goals"] },

{ n:16, title:"How the economy works", tier:"macro", desc:"Interest rates, inflation and the cycle every market rides.",
  lessons:[
  { title:"How central banks set interest rates",
    card:{ idea:"One rate set in a meeting moves every loan in the country.",
      body:"A {central bank} (the Federal Reserve in the US, the Bank of England in the UK, the European Central Bank in the eurozone) sets a {base rate} that steers borrowing costs across the economy. To cool {inflation} it raises rates, making borrowing dearer and saving more attractive; to support a weak economy it cuts them. Most governments give their central bank an {inflation target} of about 2%.",
      example:"The base rate rises from 4% to 5%. A $200,000 tracker mortgage at base + 1% goes from 5% to 6%, so a year's interest rises from $10,000 to $12,000."},
    qs:[
      {t:"mc", q:"Inflation is well above target. What does a central bank usually do?", opts:["Raise interest rates","Cut interest rates","Print a new currency","Lower taxes"], a:0, exp:"Higher rates make borrowing dearer, slowing spending and easing price rises."},
      {t:"tf", q:"Most major central banks aim for inflation of about 2% a year.", a:true, exp:"2% is the common target: low enough to feel stable, high enough to keep clear of deflation."},
      {t:"calc", q:"A $150,000 tracker mortgage is priced at base + 1%. Base rises from 3% to 4%. New yearly interest, in $?", a:7500, unit:"$", exp:"New rate: 4% + 1% = 5%. 5% × $150,000 = $7,500 a year."},
      {t:"mc", q:"Rates rise unexpectedly. What tends to happen to the prices of existing bonds?", opts:["They fall","They rise","Nothing","They double"], a:0, exp:"New bonds pay more, so older ones must get cheaper to compete. Same idea as in Capital Markets."},
      {t:"gap", q:"A central bank steers borrowing costs across the economy by setting the ___ rate.", opts:["base","tax","exchange","wage"], a:0, exp:"The base (policy) rate: mortgages, loans and savings rates are all priced off it."}
    ]},
  { title:"GDP and the business cycle",
    card:{ idea:"Economies breathe in and out.",
      body:"{GDP} (gross domestic product) is the total value of goods and services an economy produces in a period. {Real GDP} strips out inflation, so it shows whether output truly grew. Economies move through a {business cycle}: expansion, peak, contraction and trough. A {recession} is often defined as two quarters in a row of falling real GDP.",
      example:"Real GDP rises from $2,500bn to $2,550bn: growth of 2%. If it then falls 0.3% in one quarter and 0.2% in the next, that is a technical recession."},
    qs:[
      {t:"calc", q:"Real GDP grows from $2,000bn to $2,060bn. Growth rate, in %?", a:3, unit:"%", exp:"2,060 ÷ 2,000 − 1 = 3%."},
      {t:"order", q:"Put the phases of the business cycle in order, starting from growth.", items:["Expansion","Peak","Contraction","Trough"], exp:"Growth peaks, output falls, it bottoms out at the trough, and expansion begins again."},
      {t:"mc", q:"A common definition of a recession is:", opts:["Two quarters in a row of falling real GDP","Any month with high inflation","A stock market fall of 10%","Unemployment above 5%"], a:0, exp:"It is a rule of thumb rather than the only definition, but it is the one most often quoted."},
      {t:"tf", q:"GDP measures the total wealth people own.", a:false, exp:"GDP measures output produced in a period, a flow. Wealth is a stock of assets built up over time."},
      {t:"gap", q:"Real GDP adjusts output figures for ___.", opts:["inflation","population","exports","interest rates"], a:0, exp:"Without removing inflation, rising prices could look like rising output."}
    ]}
  ],
  soon:["Inflation and the CPI","Fiscal policy and government debt","Currencies and exchange rates","Jobs and wages"] },

{ n:17, title:"Money goes digital", tier:"fintech", desc:"What happens when you tap a card, and what a blockchain actually is.",
  lessons:[
  { title:"How a card payment works",
    card:{ idea:"Four parties, two seconds.",
      body:"Tap a card and four parties act. The shop's {acquirer} (its payment provider) sends the request through the {card network}, such as Visa or Mastercard, to your {card issuer}, the bank that gave you the card, which checks your account and approves it. The shop pays a fee on each sale, and part of it, the {interchange} fee, goes to the issuer.",
      example:"A $4.50 coffee at Brewline with an all-in card fee of 1.5% costs Brewline 6.75¢. If all $2,400k of its sales were by card, that would be $36k a year."},
    qs:[
      {t:"order", q:"Put a card payment in order.", items:["Customer taps their card","Acquirer sends the request","Card network routes it","Issuer approves it","Shop gets the money"], exp:"Shop's provider, then the network, then your bank. The money then flows back the other way."},
      {t:"match", q:"Match each party to its role.", pairs:[["Issuer","Bank that gave the customer the card"],["Acquirer","Payment provider that serves the shop"],["Card network","Routes payments between the two"],["Merchant","The shop being paid"]], exp:"Issuer for the customer, acquirer for the merchant, network in the middle."},
      {t:"calc", q:"A shop takes $10,000 in card sales at an all-in fee of 1.5%. Fees paid, in $?", a:150, unit:"$", exp:"1.5% × $10,000 = $150."},
      {t:"tf", q:"Visa and Mastercard are usually the banks that issued your card.", a:false, exp:"They are networks. Your card is issued by a bank or card provider and carries the network's brand."},
      {t:"mc", q:"The interchange fee is paid mainly to:", opts:["The card issuer","The customer","The government","The shop"], a:0, exp:"Interchange goes to the issuer for running the card and taking the risk. The shop ultimately pays it."}
    ]},
  { title:"Blockchain and cryptoassets",
    card:{ idea:"A shared ledger nobody can quietly edit.",
      body:"A {blockchain} is a ledger copied across many computers. New entries are added in linked blocks, so changing old ones is extremely hard. {Cryptoassets} such as bitcoin are recorded on blockchains; their prices can swing violently and they are usually not covered by the deposit protection that bank accounts have. {Stablecoins} aim to hold a steady value, such as $1, by holding reserves.",
      example:"Sam buys $500 of a cryptoasset. It falls 60% in a month: his holding is now worth $200, and no compensation scheme will make up the loss."},
    qs:[
      {t:"tf", q:"Once recorded, a blockchain entry is easy for one person to quietly change.", a:false, exp:"Every copy of the ledger would disagree. Rewriting history would mean overpowering the whole network."},
      {t:"mc", q:"What does a stablecoin aim to do?", opts:["Hold a steady value, such as $1","Rise faster than bitcoin","Pay a fixed coupon like a bond","Track the stock market"], a:0, exp:"It tries to stay pegged to a currency by holding reserves, though pegs can and have broken."},
      {t:"calc", q:"$500 of a cryptoasset falls 60%. What is it worth now, in $?", a:200, unit:"$", exp:"$500 × (1 − 0.6) = $200."},
      {t:"mc", q:"Which is a key risk of holding most cryptoassets?", opts:["High volatility and little protection if things go wrong","A guaranteed loss of value","They can never be sold","They pay too much interest"], a:0, exp:"Prices swing widely, and most cryptoassets sit outside deposit protection schemes."},
      {t:"gap", q:"A blockchain is a shared, distributed ___.", opts:["ledger","currency","bank","contract"], a:0, exp:"At heart it is a record of who owns what, kept by many computers at once."}
    ]}
  ],
  soon:["Open banking","Buy now, pay later","Robo-advisers","Tokenisation"] }
];


// ===== Brokie Dictionary: every term in the curriculum =====
// t: term, alt: other spellings matched by {links}, u/l: Learn it in Unit u, Lesson l
// def: plain English, f: formula (optional), ex: one-line $ example
const GLOSSARY = [
{t:"Money", u:1,l:1, def:"Anything a society agrees to use to pay for things, quote prices in and keep value over time.", ex:"A $10 note buys lunch today and will still buy something next week."},
{t:"Medium of exchange", u:1,l:1, def:"Money's job as the thing we hand over to buy goods and services, so nobody has to barter.", ex:"Maya pays $200 cash for a bike instead of swapping her guitar for it."},
{t:"Unit of account", u:1,l:1, def:"Money's job as the common yardstick prices are quoted in, so different things can be compared.", ex:"A $400 phone is cheaper than a $450 one; the dollar makes the comparison possible."},
{t:"Store of value", u:1,l:1, def:"Money's job of keeping its purchasing power until you need it. Inflation slowly erodes it.", ex:"$150 kept for next month still buys roughly $150 of shopping."},
{t:"Barter", u:1,l:1, def:"Swapping goods or services directly without money. It needs both sides to want what the other has.", ex:"Guitar lessons traded for plumbing work: no dollars change hands."},
{t:"Inflation", u:1,l:2, def:"The general rise in prices over time, measured by tracking the price of a typical basket of goods.", f:"Inflation rate = (Price this year ÷ Price last year − 1) × 100", ex:"A basket costing $250 rises to $260: inflation of 4%."},
{t:"Purchasing power", u:1,l:2, def:"What a given amount of money can actually buy. It falls when prices rise.", ex:"After 50% inflation, $100 buys what $66.67 used to buy."},
{t:"Deflation", u:1,l:2, def:"A general fall in prices. The opposite of inflation (prices rising more slowly is disinflation).", ex:"A basket costing $100 falls to $98: deflation of 2%."},
{t:"Interest", u:1,l:3, def:"The price of borrowing money: what a borrower pays a lender, usually quoted as a yearly percentage.", ex:"Borrow $1,000 at 10% for a year and you pay $100 in interest."},
{t:"Principal", u:1,l:3, def:"The original amount lent or invested, before any interest is added.", ex:"On a $1,000 savings deposit earning $50, the principal is the $1,000."},
{t:"Simple interest", u:1,l:3, def:"Interest paid only on the original principal, so the same amount each period.", f:"Interest = Principal × rate × years", ex:"$2,000 at 5% simple for 3 years earns $300."},
{t:"Compound interest", u:1,l:3, def:"Interest paid on the principal plus the interest already earned, so the balance snowballs.", f:"Future value = Principal × (1 + rate) ^ years", ex:"$1,000 at 10% compound for 3 years grows to $1,331."},
{t:"Time value of money", u:1,l:4, def:"The idea that a dollar today is worth more than a dollar tomorrow, because today's dollar can be invested to earn a return.", ex:"$100 today at 5% becomes $105 next year, so $100 next year is worth less than $100 now."},
{t:"Nominal return", u:1,l:5, def:"The headline return before adjusting for inflation.", ex:"A savings account paying 5% has a nominal return of 5%."},
{t:"Real return", u:1,l:5, def:"The return after inflation: what you gained in purchasing power.", f:"Real return ≈ Nominal return − Inflation", ex:"5% nominal with 3% inflation is roughly a 2% real return."},
{t:"Gross income", u:2,l:1, def:"Your pay before tax, social security, pension or anything else is taken off.", ex:"A $30,000 salary is $30,000 gross."},
{t:"Take-home pay", alt:["net pay","net income (personal)"], u:2,l:1, def:"Your pay after all deductions: the money that actually reaches your bank account. Also called net income or net pay.", f:"Take-home pay = Gross income − deductions", ex:"$3,000 gross less $750 of deductions is $2,250 take-home."},
{t:"Income tax", u:2,l:1, def:"Tax charged on your earnings, taken from your pay before you receive it.", ex:"Tom pays $3,500 income tax on a $30,000 salary."},
{t:"Social security contributions", alt:["National Insurance","Payroll taxes","Social security"], u:2,l:1, def:"Payroll deductions taken alongside income tax to fund state benefits and pensions: National Insurance in the UK, Social Security and Medicare taxes in the US, similar schemes almost everywhere.", ex:"$200 a month comes off Tom's pay as social security."},
{t:"Budget", u:2,l:2, def:"A plan for your net income: what comes in, what must go out, what you choose to spend and what you save.", ex:"$2,000 net: $1,000 needs, $600 wants, $400 saving."},
{t:"50/30/20", alt:["50/30/20 rule"], u:2,l:2, def:"A simple budget split: about 50% of net income on needs, 30% on wants, 20% on saving and debt repayment.", ex:"On $2,500 net, the 20 is $500 a month for saving."},
{t:"Emergency fund", u:2,l:3, def:"Cash set aside, instant-access, for genuine surprises such as job loss or a broken boiler. Often three to six months of essential spending.", ex:"Essentials of $1,500 a month mean a three-month fund of $4,500."},
{t:"Opportunity cost", u:2,l:4, def:"What you give up when you choose one use of money over another: the best alternative you did not take.", ex:"Spending $500 on a weekend away means giving up $500 that could have cleared a card charging 24%."},
{t:"Future value", u:2,l:5, def:"What a sum saved or invested today will be worth at a future date after earning a return.", f:"FV = PV × (1 + rate) ^ years", ex:"$1,000 at 10% for two years has a future value of $1,210."},
{t:"APR", alt:["annual percentage rate"], u:3,l:1, def:"Annual percentage rate: the yearly cost of borrowing including interest and standard fees, so loans can be compared.", ex:"$500 at 30% APR costs about $150 in a year if nothing is repaid."},
{t:"Credit card", u:3,l:2, def:"A card that lets you borrow up to a set limit. Pay the full statement balance by the due date and no interest is charged.", ex:"A $1,200 statement balance paid in full costs nothing in interest."},
{t:"Minimum payment", u:3,l:2, def:"The smallest amount a card issuer will accept each month, often 1 to 3% of the balance. Paying only this leaves most of the debt accruing interest.", ex:"On $1,000 at 24% APR, a $25 minimum clears just $5 of debt after $20 interest."},
{t:"Credit score", u:3,l:3, def:"A lender's estimate of how reliably you repay, built from your payment history, credit use, account age and recent applications.", ex:"Leo, who never misses a payment, is offered 6% APR; Nia, who has, is offered 29%."},
{t:"Credit utilisation", u:3,l:3, def:"The share of your available credit you are using. Lower usually looks better to lenders.", f:"Utilisation = Balance ÷ Credit limit", ex:"$900 used of a $3,000 limit is 30% utilisation."},
{t:"Good debt vs bad debt", u:3,l:4, def:"Borrowing that funds something that grows in value or earns income (often called good) versus borrowing for things that lose value, usually at high rates (bad).", ex:"A 5% mortgage on a home versus 29% APR on a holiday."},
{t:"Mortgage", u:3,l:5, def:"A long-term loan secured on a property. Each repayment covers interest plus a slice of the principal.", ex:"$200,000 borrowed over 25 years at 5% costs about $1,170 a month."},
{t:"Amortisation (loan)", alt:["amortisation"], u:3,l:5, def:"Paying a loan off gradually through regular payments that cover interest and reduce the balance over time.", ex:"Early mortgage payments are mostly interest; later ones mostly repay the $200,000."},
{t:"Return", u:4,l:1, def:"What an investment pays you, as income or a rise in value, usually as a % of what you put in per year.", f:"Return = (End value + income − Start value) ÷ Start value", ex:"$5,000 becoming $5,400 is an 8% return."},
{t:"Risk", u:4,l:1, def:"The chance that an investment's outcome differs from what you expected, especially the chance of losing money.", ex:"A savings account at 4% has little risk; a start-up's shares might return 15% or lose 40%."},
{t:"Asset class", u:4,l:2, def:"A family of investments that behave in similar ways: cash, bonds, shares, property, commodities.", ex:"Sam's $10,000 is split across three asset classes: cash, bonds and shares."},
{t:"Cash", u:4,l:2, def:"Money in the bank or very short-term deposits: the safest asset class, with the lowest expected return.", ex:"$2,000 in an instant-access account earning 4%."},
{t:"Property", u:4,l:2, def:"Buildings and land held to earn rent or to rise in value. Illiquid: slow and costly to buy and sell.", ex:"A flat bought for $250,000 that rents for $1,200 a month."},
{t:"Commodities", alt:["commodity"], u:4,l:2, def:"Raw materials traded in bulk: gold, oil, copper, coffee beans. An asset class driven by supply and demand rather than profits.", ex:"Coffee at $3,000 a tonne is a commodity Brewline cares about."},
{t:"Diversification", u:4,l:3, def:"Spreading money across many investments so no single failure can sink you. It reduces company-specific risk, not market-wide risk.", ex:"$10,000 across 20 companies: one halving costs $250, not $5,000."},
{t:"Index fund", u:4,l:4, def:"A fund that simply holds every investment in an index, in proportion, rather than picking favourites. Low cost, instantly diversified.", ex:"A fund tracking 100 large companies holds all 100."},
{t:"ETF", alt:["exchange-traded fund"], u:4,l:4, def:"Exchange-traded fund: a fund (often an index fund) whose shares trade on a stock exchange all day like a share.", ex:"Buying one ETF share for $50 gives a slice of hundreds of companies."},
{t:"Fees", u:4,l:5, def:"The yearly charges taken by a fund or platform, quoted as a % of your money. Small differences compound into large sums over decades.", ex:"1% a year on $10,000 over 30 years costs tens of thousands in lost growth versus 0.1%."},
{t:"Volatility", u:4,l:6, def:"How much and how fast a price swings. High volatility means big moves up and down.", ex:"A share that moves 5% most days is more volatile than one that moves 0.5%."},
{t:"Time horizon", u:4,l:6, def:"How long until you need the money. Longer horizons can ride out volatility; shorter ones cannot.", ex:"Money for a house deposit in two years has a short horizon."},
{t:"Income statement", alt:["profit and loss","P&L"], u:5,l:1, def:"The statement showing revenue, costs and profit over a period. Answers: did the company make money?", ex:"Brewline's income statement runs from $2,400k revenue to $315k net income."},
{t:"Balance sheet", u:5,l:1, def:"A snapshot at one date of what a company owns (assets), owes (liabilities) and what is left for shareholders (equity).", f:"Assets = Liabilities + Equity", ex:"Brewline: $1,630k assets = $730k liabilities + $900k equity."},
{t:"Cash flow statement", u:5,l:1, def:"The statement tracking actual cash in and out over a period, split into operating, investing and financing.", ex:"Brewline: +$425k operating, −$260k investing, −$200k financing = −$35k."},
{t:"Revenue", alt:["sales","turnover","top line"], u:5,l:2, def:"Total sales earned in the period, before any costs. The top line of the income statement.", ex:"Brewline sold $2,400k of coffee and food this year."},
{t:"Cost of sales", alt:["cost of goods sold","COGS"], u:5,l:2, def:"The direct costs of what was sold: ingredients, packaging, the goods themselves.", ex:"Brewline's beans, milk and cups cost $960k."},
{t:"Gross profit", u:5,l:2, def:"Revenue minus cost of sales: what is left after paying for the product itself.", f:"Gross profit = Revenue − Cost of sales", ex:"$2,400k − $960k = $1,440k."},
{t:"Operating costs", alt:["operating expenses","overheads"], u:5,l:2, def:"The costs of running the business beyond the product: wages, rent, marketing, head office.", ex:"Brewline's operating costs were $840k."},
{t:"EBITDA", u:5,l:2, def:"Earnings before interest, tax, depreciation and amortisation: operating profit before non-cash charges. A rough proxy for cash generated by operations.", f:"EBITDA = Gross profit − Operating costs", ex:"$1,440k − $840k = $600k."},
{t:"Depreciation and amortisation", alt:["depreciation","D&A","amortisation (accounting)"], u:5,l:2, def:"Non-cash charges that spread the cost of long-lived assets (depreciation for physical, amortisation for intangible) over the years they are used.", f:"Straight-line depreciation = Cost ÷ Useful life", ex:"A $20k machine over 5 years: $4k of depreciation a year."},
{t:"EBIT", alt:["operating profit"], u:5,l:2, def:"Earnings before interest and tax, also called operating profit: what the business earns before paying lenders and the taxman.", f:"EBIT = EBITDA − Depreciation and amortisation", ex:"$600k − $120k = $480k."},
{t:"Profit before tax", alt:["PBT","pre-tax profit"], u:5,l:2, def:"EBIT minus interest: profit after lenders are paid but before tax.", f:"PBT = EBIT − Interest", ex:"$480k − $60k = $420k."},
{t:"Net income", alt:["net profit","bottom line","profit after tax"], u:5,l:2, def:"The bottom line: what is left for shareholders after every cost, interest and tax.", f:"Net income = Profit before tax − Tax", ex:"$420k − $105k = $315k."},
{t:"Tax", alt:["corporation tax"], u:5,l:2, def:"The charge on a company's taxable profit, paid to the government.", ex:"25% of Brewline's $420k profit before tax is $105k."},
{t:"Margin", u:5,l:3, def:"A profit figure expressed as a percentage of revenue, so companies of different sizes can be compared.", f:"Margin = Profit ÷ Revenue", ex:"$315k on $2,400k of sales is a 13% net margin."},
{t:"Gross margin", u:5,l:3, def:"Gross profit as a share of revenue: how much of each $1 of sales survives the cost of the product.", f:"Gross margin = Gross profit ÷ Revenue", ex:"Brewline: 1,440 ÷ 2,400 = 60%."},
{t:"Operating margin", alt:["EBIT margin"], u:5,l:3, def:"EBIT as a share of revenue: how much of each $1 of sales is left after running costs and depreciation.", f:"Operating margin = EBIT ÷ Revenue", ex:"Brewline: 480 ÷ 2,400 = 20%."},
{t:"Net margin", u:5,l:3, def:"Net income as a share of revenue: how much of each $1 of sales reaches shareholders.", f:"Net margin = Net income ÷ Revenue", ex:"Brewline: 315 ÷ 2,400 ≈ 13%."},
{t:"Assets", alt:["asset"], u:5,l:4, def:"Things a company owns or is owed that have value: cash, stock, money due from customers, buildings and equipment.", ex:"Brewline's assets total $1,630k."},
{t:"Liabilities", alt:["liability"], u:5,l:4, def:"What a company owes to others: suppliers, lenders, the tax authority.", ex:"Brewline owes $230k to suppliers and $500k to the bank: $730k."},
{t:"Equity", alt:["shareholders' equity","net assets","book value"], u:5,l:4, def:"What belongs to shareholders: assets minus liabilities. Made up of money they put in (share capital) and profits kept back (retained earnings).", f:"Equity = Assets − Liabilities", ex:"$1,630k − $730k = $900k."},
{t:"Share capital", u:5,l:4, def:"Money shareholders originally paid into the company for their shares.", ex:"Brewline's founders and investors put in $300k."},
{t:"Current assets", u:5,l:4, def:"Assets expected to turn into cash within a year: cash, inventory, receivables.", ex:"Brewline: $140k + $100k + $150k = $390k."},
{t:"Current liabilities", u:5,l:4, def:"Debts due within a year, such as supplier bills and tax owed.", ex:"Brewline's $230k of trade payables."},
{t:"Property, plant and equipment", alt:["PP&E","fixed assets","non-current assets"], u:5,l:4, def:"Long-lived physical assets: buildings, shop fit-outs, machines, shown net of accumulated depreciation.", ex:"Brewline's shops and machines: $1,240k after depreciation."},
{t:"Operating cash flow", alt:["cash from operations"], u:5,l:5, def:"Cash generated by running the business: net income, plus non-cash charges, adjusted for working capital.", f:"OCF = Net income + D&A − increase in working capital", ex:"Brewline: 315 + 120 − 20 − 20 + 30 = $425k."},
{t:"Investing cash flow", u:5,l:5, def:"Cash spent buying long-lived assets (capital expenditure) or received from selling them.", ex:"Brewline spent $260k on new shop fit-outs: −$260k."},
{t:"Financing cash flow", u:5,l:5, def:"Cash between the company and its funders: loans raised or repaid, shares issued, dividends paid.", ex:"Brewline repaid $100k of loan and paid $100k of dividends: −$200k."},
{t:"Capital expenditure", alt:["capex"], u:5,l:5, def:"Spending on assets that last for years: buildings, fit-outs, machines. Hits cash now and profit gradually through depreciation.", ex:"Brewline's $260k of new shop fit-outs."},
{t:"Dividends", alt:["dividend"], u:5,l:5, def:"Cash paid out of profits to shareholders. What is not paid out stays as retained earnings.", ex:"Brewline paid $100k, 10¢ a share on 1,000,000 shares."},
{t:"Retained earnings", alt:["reserves"], u:5,l:6, def:"Profits kept in the business over its life rather than paid out as dividends. Part of equity.", f:"Closing RE = Opening RE + Net income − Dividends", ex:"385 + 315 − 100 = $600k."},
{t:"Accrual accounting", alt:["accruals"], u:5,l:7, def:"Recording sales when earned and costs when incurred, not when cash moves. It is why profit and cash differ.", ex:"A $10,000 sale on 30-day terms counts as revenue today though the cash arrives next month."},
{t:"Receivables", alt:["trade receivables","accounts receivable","debtors"], u:5,l:7, def:"Money customers owe for sales already made. Rising receivables absorb cash.", ex:"Brewline is owed $100k by corporate clients and card processors."},
{t:"Inventory", alt:["stock"], u:5,l:7, def:"Goods bought or made but not yet sold. Cash tied up on the shelf.", ex:"$140k of beans, milk, cups and pastries."},
{t:"Payables", alt:["trade payables","accounts payable","creditors"], u:5,l:7, def:"Money the company owes suppliers for goods already received. Rising payables release cash.", ex:"Brewline owes suppliers $230k."},
{t:"Current ratio", u:5,l:8, def:"A liquidity test: can short-term assets cover short-term debts? Below 1 is a warning sign.", f:"Current ratio = Current assets ÷ Current liabilities", ex:"Brewline: 390 ÷ 230 ≈ 1.7×."},
{t:"Debt-to-equity", alt:["D/E ratio"], u:5,l:8, def:"How much the company has borrowed compared with what owners have put in. Higher means more financial risk.", f:"Debt-to-equity = Total debt ÷ Equity", ex:"Brewline: 500 ÷ 900 ≈ 0.56×."},
{t:"Return on equity", alt:["ROE"], u:5,l:8, def:"Net income as a share of shareholders' equity: how hard the owners' money is working.", f:"ROE = Net income ÷ Equity", ex:"Brewline: 315 ÷ 900 = 35%."},
{t:"Working capital", u:6,l:1, def:"The money tied up in day-to-day trading: stock, customer debts and cash, less supplier bills.", ex:"Brewline has $160k of working capital at year end."},
{t:"Net working capital", alt:["NWC","operating working capital"], u:6,l:1, def:"Current assets minus current liabilities. Analysts often exclude cash and debt: inventory + receivables − payables.", f:"NWC = Current assets − Current liabilities", ex:"390 − 230 = $160k (operating NWC: 140 + 100 − 230 = $10k)."},
{t:"Operating expenditure", alt:["opex"], u:6,l:3, def:"The day-to-day costs of running the business, expensed as incurred: wages, rent, marketing, utilities.", ex:"Brewline's $840k of wages, rent and marketing."},
{t:"Free cash flow", alt:["FCF"], u:6,l:5, def:"Cash left after running the business and funding its capital expenditure: the cash truly available to lenders and shareholders.", f:"FCF = Operating cash flow − Capital expenditure", ex:"Brewline: 425 − 260 = $165k."},
{t:"Leverage", alt:["gearing"], u:6,l:6, def:"Using borrowed money alongside equity. It magnifies returns when things go well and losses when they do not. Gearing is the UK term.", f:"Gearing = Debt ÷ (Debt + Equity)", ex:"Brewline: 500 ÷ 1,400 ≈ 36%."},
{t:"Interest cover", u:6,l:6, def:"How many times operating profit covers the interest bill. Lower means lenders should worry.", f:"Interest cover = EBIT ÷ Interest", ex:"Brewline: 480 ÷ 60 = 8×."},
{t:"Net debt", u:6,l:7, def:"Borrowings minus cash: what the company would owe if it used all its cash to repay debt.", f:"Net debt = Debt − Cash", ex:"Brewline: 500 − 150 = $350k."},
{t:"Enterprise value", alt:["EV"], u:6,l:7, def:"The value of the whole business to all its funders: equity value plus net debt. What you would pay to own it debt-free.", f:"EV = Market cap + Net debt", ex:"Market cap $4.5m + net debt $0.35m = EV $4.85m."},
{t:"Equity value", u:6,l:7, def:"The value belonging to shareholders alone: enterprise value minus net debt. For a listed company, its market cap.", f:"Equity value = EV − Net debt", ex:"EV $4.85m − net debt $0.35m = $4.5m."},
{t:"Share", alt:["shares","stock (equity)","equity (share)"], u:7,l:1, def:"A slice of ownership in a company, with a claim on its profits and on what is left after debts are paid.", ex:"Own 10,000 of Brewline's 1,000,000 shares and you own 1%."},
{t:"Shareholders", alt:["shareholder","stockholder"], u:7,l:1, def:"The owners of a company's shares. They are paid last if the company fails, which is why shares carry more risk than bonds.", ex:"Brewline's shareholders received $100k in dividends this year."},
{t:"Market capitalisation", alt:["market cap"], u:7,l:2, def:"The stock market's price tag for all of a company's equity: share price times the number of shares.", f:"Market cap = Share price × Number of shares", ex:"1,000,000 shares × $4.50 = $4.5m."},
{t:"Bid", alt:["bid price"], u:7,l:3, def:"The highest price a buyer is currently willing to pay for a share. Sell immediately and this is what you get.", ex:"Brewline bid $4.48."},
{t:"Ask", alt:["ask price","offer","offer price"], u:7,l:3, def:"The lowest price a seller is currently willing to accept. Buy immediately and this is what you pay.", ex:"Brewline ask $4.52."},
{t:"Spread", alt:["bid-ask spread"], u:7,l:3, def:"The gap between ask and bid: a round-trip cost of trading that goes to market makers. Narrow for busy shares, wide for obscure ones.", f:"Spread = Ask − Bid", ex:"$4.52 − $4.48 = 4¢, about 0.9% of the price."},
{t:"Market makers", alt:["market maker"], u:7,l:3, def:"Dealers who quote both a bid and an ask all day, standing ready to buy or sell so that others can trade instantly.", ex:"A market maker earns the 4¢ spread on each Brewline round trip."},
{t:"Dividend yield", u:7,l:4, def:"Annual dividend per share as a % of the share price.", f:"Dividend yield = Dividend per share ÷ Share price", ex:"10¢ ÷ $4.50 ≈ 2.2%."},
{t:"Buyback", alt:["share buyback"], u:7,l:4, def:"A company using cash to buy its own shares back, reducing the share count so each remaining share owns more.", ex:"Buying back 100,000 of 1,000,000 shares leaves 900,000."},
{t:"P/E ratio", alt:["price-to-earnings","P/E"], u:7,l:5, def:"Share price divided by earnings per share: how many years of profit you pay for. A quick way to compare valuations.", f:"P/E = Share price ÷ Earnings per share", ex:"$4.50 ÷ 31.5¢ ≈ 14×."},
{t:"EV/EBITDA", u:7,l:5, def:"Enterprise value divided by EBITDA: a valuation multiple that ignores differences in debt, tax and depreciation.", f:"EV/EBITDA = Enterprise value ÷ EBITDA", ex:"$4.85m ÷ $0.6m ≈ 8×."},
{t:"Index", alt:["stock index"], u:7,l:6, def:"A basket of shares tracked as one number to show how a market or sector is doing.", ex:"An index of the 100 largest UK companies."},
{t:"IPO", alt:["initial public offering","flotation"], u:7,l:7, def:"Initial public offering: the first time a company sells shares to the public and lists on a stock exchange.", ex:"Brewline sells 200,000 new shares at $4 to list on an exchange."},
{t:"Bond", alt:["bonds","fixed income"], u:8,l:1, def:"A loan to a government or company sliced into tradeable pieces, paying fixed interest (the coupon) and repaying face value at maturity.", ex:"A $1,000 Brewline bond with a 5% coupon pays $50 a year for 10 years."},
{t:"Face value", alt:["par","par value","nominal value"], u:8,l:1, def:"The amount a bond repays at maturity and the base its coupon is calculated on.", ex:"$1,000 face value, 5% coupon = $50 a year."},
{t:"Coupon", alt:["coupon rate"], u:8,l:1, def:"The fixed annual interest a bond pays, quoted as a % of face value.", f:"Coupon payment = Coupon rate × Face value", ex:"4% × $2,000 = $80 a year."},
{t:"Maturity", u:8,l:1, def:"The date a bond's face value is repaid and the loan ends.", ex:"A 10-year bond issued in 2026 matures in 2036."},
{t:"Current yield", alt:["running yield"], u:8,l:2, def:"A bond's annual coupon as a % of its current price. Price falls, yield rises; price rises, yield falls.", f:"Current yield = Annual coupon ÷ Price", ex:"$60 ÷ $1,200 = 5%."},
{t:"Yield to maturity", alt:["YTM"], u:8,l:3, def:"The total annual return from buying a bond at today's price and holding it to maturity, counting coupons and the gain or loss to face value.", ex:"Pay $950 for a one-year 5% bond and receive $1,050: about 10.5%."},
{t:"Discount (bond)", alt:["bond discount"], u:8,l:3, def:"A bond price below face value. Its yield to maturity is then higher than its coupon rate.", ex:"A $1,000 bond trading at $950 is at a $50 discount."},
{t:"Premium (bond)", alt:["bond premium"], u:8,l:3, def:"A bond price above face value. Its yield to maturity is then lower than its coupon rate.", ex:"A $1,000 bond trading at $1,050 is at a $50 premium."},
{t:"Duration", u:8,l:4, def:"A measure of how sensitive a bond's price is to interest-rate changes, in years. Longer duration, bigger price swings.", ex:"A 7-year-duration bond falls about 7% if yields rise by 1 percentage point."},
{t:"Credit rating", u:8,l:5, def:"An agency's grade of how likely a borrower is to repay, from AAA (safest) down to default.", ex:"A BB-rated company pays more interest than an AA-rated one."},
{t:"Credit spread", u:8,l:5, def:"The extra yield a riskier borrower must pay over a safe government bond.", f:"Spread = Corporate yield − Government yield", ex:"6% corporate versus 4% government: a 2% spread."},
{t:"Government bond", alt:["gilt"], u:8,l:6, def:"A bond issued by a national government. In the UK, gilts. Usually the lowest-risk bonds in a currency.", ex:"A 10-year gilt paying 4%."},
{t:"Corporate bond", u:8,l:6, def:"A bond issued by a company. Pays more than government bonds to compensate for the risk the company fails.", ex:"Brewline's 5% bond."},
{t:"Yield curve", u:8,l:7, def:"A chart of government bond yields against their maturities. Usually upward-sloping: longer loans pay more.", ex:"2-year at 4%, 10-year at 4.5%, 30-year at 5%."},
{t:"Derivative", alt:["derivatives"], u:9,l:1, def:"A contract whose value depends on the price of something else (the underlying): shares, commodities, rates, currencies.", ex:"A contract to buy coffee at $3,000 a tonne in six months."},
{t:"Underlying", alt:["underlying asset"], u:9,l:1, def:"The asset a derivative's value is based on.", ex:"For a coffee future, the underlying is coffee beans."},
{t:"Hedging", alt:["hedge"], u:9,l:1, def:"Using a contract to reduce a risk you already have, like a farmer locking in a selling price.", ex:"Brewline fixes its milk price to protect its margins."},
{t:"Speculating", alt:["speculate","speculation"], u:9,l:1, def:"Taking on a position purely to profit from an expected price move.", ex:"Buying a coffee future with no coffee business, hoping prices rise."},
{t:"Forward", alt:["forward contract"], u:9,l:2, def:"A private agreement to buy or sell an asset at a set price on a future date.", ex:"Brewline agrees to buy milk at $1.00 a litre in three months."},
{t:"Future", alt:["futures","futures contract"], u:9,l:2, def:"A standardised forward traded on an exchange, which guarantees both sides and settles gains and losses daily.", ex:"A standard coffee future for 10 tonnes."},
{t:"Marking to market", alt:["mark to market"], u:9,l:2, def:"Revaluing a position at today's market price and settling the day's gain or loss in cash.", ex:"Coffee falls $100 a tonne; the buyer's account is debited $1,000 on a 10-tonne future."},
{t:"Call option", alt:["call"], u:9,l:3, def:"The right, but not the obligation, to buy an asset at a fixed strike price before expiry. You pay a premium for the right.", f:"Profit at expiry = max(Share price − Strike, 0) − Premium", ex:"Strike $5, premium 50¢, share at $6: profit 50¢."},
{t:"Strike price", alt:["strike","exercise price"], u:9,l:3, def:"The fixed price at which an option lets you buy (call) or sell (put) the underlying.", ex:"A call with a $5 strike lets you buy Brewline shares at $5."},
{t:"Premium (option)", alt:["option premium"], u:9,l:3, def:"The price paid to buy an option. It is the most the buyer can lose.", ex:"50¢ per share for a Brewline call."},
{t:"Put option", alt:["put"], u:9,l:4, def:"The right, but not the obligation, to sell an asset at a fixed strike price before expiry.", f:"Profit at expiry = max(Strike − Share price, 0) − Premium", ex:"Strike $5, premium 40¢, share at $4: profit 60¢."},
{t:"Swap", u:9,l:6, def:"An agreement to exchange one stream of payments for another, most commonly a fixed interest rate for a floating one.", ex:"Brewline swaps its variable loan rate for a fixed 6%."},
{t:"Discounting", u:10,l:1, def:"Converting a future amount into its value today by dividing by (1 + discount rate) for each year of waiting. The reverse of compounding.", ex:"$1,100 in a year at 10% is worth $1,000 today."},
{t:"Present value", alt:["PV"], u:10,l:1, def:"What a future cash flow is worth today after discounting.", f:"PV = Future value ÷ (1 + rate) ^ years", ex:"$1,331 in 3 years at 10% has a PV of $1,000."},
{t:"Discount rate", u:10,l:1, def:"The rate used to discount future cash flows. Reflects the time wait and the risk; for a company, usually its WACC.", ex:"At 25%, $500 next year is worth $400 today."},
{t:"Net present value", alt:["NPV"], u:10,l:2, def:"The sum of a project's discounted cash flows minus its upfront cost. Positive means it creates value at that discount rate.", f:"NPV = Σ Cash flow ÷ (1 + r) ^ t − Initial cost", ex:"$1,200 ÷ 1.1 − $1,000 = $90.91."},
{t:"Internal rate of return", alt:["IRR"], u:10,l:2, def:"The discount rate that makes a project's NPV exactly zero: its break-even return.", ex:"Pay $1,000, get $1,200 in a year: IRR 20%."},
{t:"Cost of debt", u:10,l:3, def:"The interest rate a company pays on its borrowing, taken after tax in WACC because interest is tax-deductible.", f:"After-tax cost of debt = Rate × (1 − Tax rate)", ex:"6% × (1 − 0.25) = 4.5%."},
{t:"Cost of equity", u:10,l:3, def:"The return shareholders require for the risk of owning the company. Higher than the cost of debt because they are paid last.", ex:"Brewline's shareholders expect 10%."},
{t:"Weighted average cost of capital", alt:["WACC"], u:10,l:3, def:"The blended cost of a company's debt and equity, weighted by their share of funding. The usual discount rate for its cash flows.", f:"WACC = D/(D+E) × Cost of debt × (1 − t) + E/(D+E) × Cost of equity", ex:"0.4 × 4.5% + 0.6 × 10% = 7.8%."},
{t:"DCF", alt:["discounted cash flow"], u:10,l:4, def:"Discounted cash flow valuation: forecast a company's free cash flows, discount them at WACC and add them up to get its value.", ex:"Brewline's future cash flows discounted at 7.8%."},
{t:"Terminal value", u:10,l:4, def:"The value of all cash flows beyond the forecast period, usually the biggest part of a DCF.", f:"TV = Final cash flow × (1 + g) ÷ (WACC − g)", ex:"$200k growing 2% at 7.8% WACC: $3.5m."},
{t:"Comparable companies", alt:["comps","trading multiples"], u:10,l:5, def:"Valuing a company by applying the multiples (like EV/EBITDA) that similar listed companies trade on.", ex:"Peers at 8× EBITDA imply Brewline is worth 8 × $600k = $4.8m."},
{t:"Financial model", alt:["model"], u:11,l:1, def:"A spreadsheet that forecasts a company's future from a small set of assumptions, with inputs feeding calculations and outputs.", ex:"Change Brewline's growth from 10% to 15% and the model updates profit, cash and the balance sheet."},
{t:"Assumptions", alt:["assumption"], u:11,l:1, def:"The inputs a forecast rests on, such as growth, margins and investment. Every output is only as good as these.", ex:"Brewline opens two new shops a year: an assumption."},
{t:"Three-statement model", alt:["3-statement model"], u:11,l:1, def:"A model that links the income statement, balance sheet and cash flow statement so a change in one flows through to the others.", ex:"Higher revenue raises net income, retained earnings and closing cash at once."},
{t:"Scenario analysis", alt:["scenarios"], u:11,l:1, def:"Running a model under different full sets of assumptions, such as base, upside and downside cases.", ex:"Brewline's downside case assumes no new shops and flat prices."},
{t:"Forecast drivers", alt:["forecast driver","drivers","driver"], u:11,l:2, def:"The underlying quantities a forecast is built from, such as shops × revenue per shop, rather than one top-down guess.", f:"Revenue = Number of shops × Revenue per shop", ex:"14 shops × $205k = $2,870k."},
{t:"Growth rate", u:11,l:2, def:"How much a figure rises from one period to the next, as a percentage.", f:"Growth = (This year ÷ Last year) − 1", ex:"$2,400k to $2,880k is 20% growth."},
{t:"Investment bank", alt:["investment banks","investment banking"], u:12,l:1, def:"A bank that helps companies and governments raise money and do deals, and trades securities for investors. Paid mostly in fees.", ex:"A bank charging 3% to arrange Brewline's $2m share sale earns $60,000."},
{t:"M&A advisory", alt:["M&A","mergers and acquisitions"], u:12,l:1, def:"Bankers who advise companies on buying, selling or merging businesses.", ex:"A 1% fee on a $500m deal is $5m."},
{t:"Equity capital markets", alt:["ECM"], u:12,l:1, def:"The investment banking team that helps companies raise money by selling shares, for example in an IPO.", ex:"ECM bankers price and sell Brewline's new shares."},
{t:"Debt capital markets", alt:["DCM"], u:12,l:1, def:"The investment banking team that helps companies and governments raise money by issuing bonds.", ex:"DCM arranges a $5m Brewline bond with a 5% coupon."},
{t:"Sales and trading", alt:["S&T"], u:12,l:1, def:"The desks that buy and sell shares, bonds and derivatives for investors, earning spreads and commissions.", ex:"A trader buys gilts from a pension fund and sells them on to an insurer."},
{t:"Acquisition", alt:["acquisitions","takeover"], u:12,l:2, def:"One company buying control of another.", ex:"A rival buys all 1,000,000 Brewline shares at $5.40."},
{t:"Merger", alt:["mergers"], u:12,l:2, def:"Two companies combining into one, usually with shareholders of both owning the new company.", ex:"Two coffee chains merge into a single 30-shop business."},
{t:"Takeover premium", alt:["control premium","premium (takeover)"], u:12,l:2, def:"The amount a buyer pays above the target's undisturbed share price to win control.", f:"Premium = Offer price ÷ Share price − 1", ex:"$5.40 offered for shares at $4.50 is a 20% premium."},
{t:"Synergies", alt:["synergy"], u:12,l:2, def:"Extra value that exists only once two businesses combine: shared costs, cross-selling or scale.", ex:"Sharing one roastery saves the combined chain $300k a year."},
{t:"Private equity", alt:["PE"], u:13,l:1, def:"Investment firms that raise funds to buy companies, improve them and sell them, usually within three to seven years.", ex:"A $500m fund buys five chains like Brewline."},
{t:"Limited partners", alt:["limited partner","LP","LPs"], u:13,l:1, def:"The investors in a private equity fund, such as pension funds and endowments. They provide money but not day-to-day decisions.", ex:"A pension fund commits $50m to a $500m fund."},
{t:"General partner", alt:["GP"], u:13,l:1, def:"The private equity firm that runs the fund, chooses investments and earns fees and carried interest.", ex:"The GP decides to buy Brewline and later sells it."},
{t:"Management fee", u:13,l:1, def:"The yearly fee a fund charges its investors to cover running costs, often about 2% of the fund.", ex:"2% of a $500m fund is $10m a year."},
{t:"Carried interest", alt:["carry"], u:13,l:1, def:"The general partner's share of a fund's profits, often about 20%, usually paid only above a minimum 'hurdle' return.", ex:"20% of $300m of profit is $60m."},
{t:"2 and 20", alt:["two and twenty"], u:13,l:1, def:"Shorthand for the classic fund fee model: a 2% yearly management fee plus 20% of profits as carried interest.", ex:"On a $1bn fund: $20m a year, plus a fifth of the gains."},
{t:"Leveraged buyout", alt:["LBO","LBOs"], u:13,l:2, def:"Buying a company with a large share of borrowed money, repaying the debt from its cash flows and selling later.", ex:"$10m purchase: $4m equity, $6m debt."},
{t:"MOIC", alt:["multiple on invested capital","money multiple"], u:13,l:2, def:"How many times investors get their money back: the value returned divided by the amount invested.", f:"MOIC = Value returned ÷ Equity invested", ex:"$12m back on $4m invested is 3.0×."},
{t:"Credit analysis", u:14,l:1, def:"Judging whether a borrower will repay a loan on time and in full, and how much a lender could lose if not.", ex:"A bank checks Brewline's cash flow before lending $500k."},
{t:"Five Cs of credit", alt:["5 Cs","five Cs"], u:14,l:1, def:"A lender's checklist: character, capacity, capital, collateral and conditions.", ex:"Brewline scores well on capacity: EBITDA of $600k against $60k of interest."},
{t:"Collateral", u:14,l:1, def:"Assets a borrower pledges to a lender, which the lender can claim and sell if the loan is not repaid.", ex:"Brewline pledges its shops against a $500k loan."},
{t:"Secured loan", alt:["secured"], u:14,l:1, def:"A loan backed by collateral. Safer for the lender, so usually cheaper for the borrower.", ex:"A mortgage is a loan secured on a home."},
{t:"Net leverage", alt:["leverage ratio","net debt to EBITDA"], u:14,l:2, def:"Net debt divided by EBITDA: roughly how many years of earnings it would take to repay the debt.", f:"Net leverage = Net debt ÷ EBITDA", ex:"Brewline: 350 ÷ 600 ≈ 0.6×."},
{t:"Covenants", alt:["covenant"], u:14,l:2, def:"Promises in a loan agreement, such as keeping leverage below a limit. Breaking one gives the lender the right to act.", ex:"A covenant requires net leverage below 3.0×."},
{t:"Asset allocation", u:15,l:1, def:"How a portfolio is split between asset classes such as shares, bonds and cash. The biggest driver of long-run results.", ex:"$100k split 60/40: $60k shares, $40k bonds."},
{t:"Risk tolerance", u:15,l:1, def:"How much loss and volatility an investor can bear, financially and emotionally, without abandoning the plan.", ex:"Someone who would sell after a 10% fall has low risk tolerance."},
{t:"60/40 portfolio", alt:["60/40"], u:15,l:1, def:"A classic balanced portfolio holding 60% shares and 40% bonds.", ex:"$50k in a 60/40 portfolio: $30k shares, $20k bonds."},
{t:"Rebalancing", alt:["rebalance"], u:15,l:1, def:"Trading a portfolio back to its target mix after price moves have pushed it off course.", ex:"Shares grow to 65%; sell $6k of them to get back to 60%."},
{t:"Sharpe ratio", u:15,l:2, def:"Return above the risk-free rate per unit of volatility: how much reward each unit of risk earned.", f:"Sharpe = (Return − Risk-free rate) ÷ Volatility", ex:"(10% − 4%) ÷ 15% = 0.4."},
{t:"Risk-free rate", u:15,l:2, def:"The return on a near-riskless investment, usually short-term government debt. The baseline other returns are judged against.", ex:"If short-term gilts yield 4%, that is the risk-free rate."},
{t:"Benchmark", u:15,l:2, def:"The index or yardstick a fund's performance is compared with.", ex:"A UK equity fund might be measured against an index of large UK companies."},
{t:"Alpha", u:15,l:2, def:"Return above the benchmark: the part of performance credited to the manager's skill.", ex:"Fund up 9% when its benchmark rose 7%: 2% of alpha."},
{t:"Central bank", alt:["central banks"], u:16,l:1, def:"The institution that issues a country's currency and sets its key interest rate: the Federal Reserve, the Bank of England, the European Central Bank.", ex:"The central bank raises its base rate to cool inflation."},
{t:"Base rate", alt:["Bank Rate","policy rate"], u:16,l:1, def:"The interest rate a central bank sets, which steers borrowing and saving rates across the economy.", ex:"Base rate 4%: a tracker mortgage at base + 1% charges 5%."},
{t:"Inflation target", u:16,l:1, def:"The inflation rate a central bank aims for, usually set by the government. Most major economies target about 2%.", ex:"Inflation at 4% is double the 2% target, so rates are likely to rise."},
{t:"GDP", alt:["gross domestic product"], u:16,l:2, def:"Gross domestic product: the total value of goods and services an economy produces in a period.", ex:"UK GDP of about $2.5tn a year."},
{t:"Real GDP", u:16,l:2, def:"GDP adjusted for inflation, so it shows whether output genuinely grew.", f:"Real growth ≈ Nominal growth − Inflation", ex:"Nominal growth of 5% with 3% inflation is about 2% real growth."},
{t:"Business cycle", alt:["economic cycle"], u:16,l:2, def:"The recurring pattern of expansion, peak, contraction and trough in economic activity.", ex:"Profits and hiring rise in expansions and fall in contractions."},
{t:"Recession", u:16,l:2, def:"A significant fall in economic activity, often defined as two quarters in a row of falling real GDP.", ex:"GDP falls 0.3% then 0.2%: a technical recession."},
{t:"Acquirer", alt:["merchant acquirer"], u:17,l:1, def:"The payment provider that processes card payments on behalf of a shop and pays the money into its account.", ex:"Brewline's acquirer settles its card takings each day."},
{t:"Card network", alt:["card scheme","payment network"], u:17,l:1, def:"The network, such as Visa or Mastercard, that routes card payments between acquirers and issuers and sets the rules.", ex:"A tap routes from the café's acquirer to your bank through the network."},
{t:"Card issuer", alt:["issuer","issuing bank"], u:17,l:1, def:"The bank or provider that gave the customer the card and approves or declines each payment.", ex:"Your bank checks your balance and approves a $4.50 coffee."},
{t:"Interchange", alt:["interchange fee"], u:17,l:1, def:"The part of a card payment fee that goes to the card issuer. The shop ultimately pays it.", ex:"A small slice of the 6.75¢ fee on a $4.50 coffee goes to your bank."},
{t:"Blockchain", u:17,l:2, def:"A shared ledger copied across many computers, with entries added in linked blocks that are extremely hard to change.", ex:"Every bitcoin transfer is recorded on its blockchain."},
{t:"Cryptoassets", alt:["cryptoasset","crypto","cryptocurrency"], u:17,l:2, def:"Digital assets recorded on a blockchain, such as bitcoin. Highly volatile and usually outside the deposit protection that bank accounts have.", ex:"$500 of a cryptoasset falling 60% leaves $200."},
{t:"Stablecoins", alt:["stablecoin"], u:17,l:2, def:"Cryptoassets that aim to hold a steady value, such as $1, by holding reserves. Pegs can still break.", ex:"An issuer holds $100m of reserves for 100 million $1 coins."}
];

// ===== Brewline (fictional coffee-shop chain): two years of tied statements, $000 =====
// v: [Year 2, Year 1]. kind: "line" | "sub" (subtotal) | "total" | "memo"
const BREWLINE = {
  name:"Brewline", desc:"A fictional 12-shop coffee chain. All figures $000.",
  years:["Year 2","Year 1"],
  income:[
    {k:"rev", label:"Revenue", v:[2400,2000], kind:"line", what:"Total sales of coffee, food and drinks across every shop, before any costs.", how:"Cups sold × price, summed over the year.", tells:"Growth: 2,400 vs 2,000 is +20% on last year. The top line sets the size of everything below it."},
    {k:"cos", label:"Cost of sales", v:[-960,-820], kind:"line", what:"The direct cost of what was sold: beans, milk, cups, pastries.", how:"Cost of the ingredients and packaging in every item sold.", tells:"960 ÷ 2,400 = 40¢ of every $1 of sales goes on the product itself."},
    {k:"gp", label:"Gross profit", v:[1440,1180], kind:"sub", what:"What is left after paying for the product.", how:"Revenue − cost of sales = 2,400 − 960 = 1,440.", tells:"Gross margin: 1,440 ÷ 2,400 = 60%. Last year: 1,180 ÷ 2,000 = 59%. Pricing power is holding."},
    {k:"opex", label:"Operating costs", v:[-840,-720], kind:"line", what:"The cost of running the shops: wages, rent, utilities, marketing, head office.", how:"All running costs except the product itself and depreciation.", tells:"840 ÷ 2,400 = 35% of revenue. Costs grew 17%, slower than sales (20%), so margins expanded."},
    {k:"ebitda", label:"EBITDA", v:[600,460], kind:"sub", what:"Earnings before interest, tax, depreciation and amortisation.", how:"Gross profit − operating costs = 1,440 − 840 = 600.", tells:"EBITDA margin: 600 ÷ 2,400 = 25%. A rough proxy for the cash the shops generate before investment."},
    {k:"da", label:"Depreciation & amortisation", v:[-120,-100], kind:"line", what:"This year's slice of the cost of shop fit-outs and machines bought in past years. No cash leaves.", how:"Each asset's cost spread evenly over its useful life.", tells:"120 ÷ 1,240 of PP&E ≈ 10%, so assets are written off over about ten years on average."},
    {k:"ebit", label:"EBIT (operating profit)", v:[480,360], kind:"sub", what:"Profit from operations before paying lenders and the taxman.", how:"EBITDA − D&A = 600 − 120 = 480.", tells:"Operating margin: 480 ÷ 2,400 = 20%. Interest cover: 480 ÷ 60 = 8×, so the loan is comfortably affordable."},
    {k:"int", label:"Interest", v:[-60,-60], kind:"line", what:"Interest paid on the bank loan.", how:"10% on the $600k loan outstanding at the start of the year.", tells:"Unchanged because repayment happened at year end. Next year it should fall to 10% × 500 = 50."},
    {k:"pbt", label:"Profit before tax", v:[420,300], kind:"sub", what:"Profit after lenders are paid, before tax.", how:"EBIT − interest = 480 − 60 = 420.", tells:"Up 40% on last year's 300: operating leverage at work, since fixed costs did not grow with sales."},
    {k:"tax", label:"Tax at 25%", v:[-105,-75], kind:"line", what:"Corporation tax on the profit before tax.", how:"25% × 420 = 105.", tells:"The effective rate equals the headline rate: no unusual tax items."},
    {k:"ni", label:"Net income", v:[315,225], kind:"total", what:"The bottom line: what belongs to shareholders after every cost.", how:"Profit before tax − tax = 420 − 105 = 315.", tells:"Net margin: 315 ÷ 2,400 ≈ 13%. This 315 is the first line of the cash flow statement and flows into retained earnings on the balance sheet."}
  ],
  balance:[
    {k:"ppe", label:"Property, plant & equipment", v:[1240,1100], kind:"line", group:"Assets", what:"Shops, fit-outs and espresso machines, net of accumulated depreciation.", how:"Opening 1,100 + capex 260 − depreciation 120 = 1,240.", tells:"The business is investing faster than its assets wear out: a growing chain."},
    {k:"inv", label:"Inventory", v:[140,120], kind:"line", group:"Assets", what:"Beans, milk, cups and food on the shelves, not yet sold.", how:"Cost of stock held at year end.", tells:"140 ÷ 960 cost of sales × 365 ≈ 53 days of stock. Up 20 on last year, which absorbed cash."},
    {k:"rec", label:"Receivables", v:[100,80], kind:"line", group:"Assets", what:"Money owed by corporate catering clients and card processors.", how:"Invoices issued but not yet paid at year end.", tells:"100 ÷ 2,400 × 365 ≈ 15 days of sales outstanding. Rising receivables also absorb cash."},
    {k:"cash", label:"Cash", v:[150,185], kind:"line", group:"Assets", what:"Money in the bank.", how:"Equals closing cash on the cash flow statement.", tells:"Fell 35 despite a 315 profit: the cash went into new shops, loan repayment and dividends."},
    {k:"ta", label:"Total assets", v:[1630,1485], kind:"total", group:"Assets", what:"Everything the company owns or is owed.", how:"1,240 + 140 + 100 + 150 = 1,630.", tells:"Current assets are 390 (inventory + receivables + cash); the rest is long-lived."},
    {k:"pay", label:"Trade payables", v:[230,200], kind:"line", group:"Liabilities", what:"Money owed to suppliers for beans, milk and services already received.", how:"Supplier invoices unpaid at year end.", tells:"The only current liability. Current ratio: 390 ÷ 230 ≈ 1.7×. Paying suppliers a little later released 30 of cash."},
    {k:"loan", label:"Bank loan", v:[500,600], kind:"line", group:"Liabilities", what:"A five-year term loan from the bank.", how:"Opening 600 − repayment 100 = 500.", tells:"Debt-to-equity: 500 ÷ 900 ≈ 0.56×. Net debt: 500 − 150 = 350."},
    {k:"tl", label:"Total liabilities", v:[730,800], kind:"total", group:"Liabilities", what:"Everything the company owes.", how:"230 + 500 = 730.", tells:"Liabilities fell while assets grew: the business is being funded more by its own profits."},
    {k:"sc", label:"Share capital", v:[300,300], kind:"line", group:"Equity", what:"Money shareholders originally paid in for their 1,000,000 shares.", how:"Unchanged: no new shares issued.", tells:"30¢ a share paid in; the shares now trade at $4.50 in our examples."},
    {k:"re", label:"Retained earnings", v:[600,385], kind:"line", group:"Equity", what:"Profits kept in the business over its life rather than paid out.", how:"Opening 385 + net income 315 − dividends 100 = 600.", tells:"This is where the income statement meets the balance sheet."},
    {k:"te", label:"Total equity", v:[900,685], kind:"total", group:"Equity", what:"What belongs to shareholders: assets minus liabilities.", how:"300 + 600 = 900. Check: 1,630 − 730 = 900.", tells:"Return on equity: 315 ÷ 900 = 35%."},
    {k:"tle", label:"Total liabilities + equity", v:[1630,1485], kind:"total", group:"Equity", what:"Where the money to buy the assets came from.", how:"730 + 900 = 1,630.", tells:"Equals total assets. The balance sheet balances."}
  ],
  cash:[
    {k:"ni", label:"Net income", v:[315,225], kind:"line", group:"Operating", what:"The starting point: profit from the income statement.", how:"Carried straight from the bottom line.", tells:"Profit is where cash flow begins, but not where it ends."},
    {k:"da", label:"Add back: depreciation & amortisation", v:[120,100], kind:"line", group:"Operating", what:"A non-cash charge that reduced profit, added back to get to cash.", how:"Same 120 as on the income statement.", tells:"The cash for these assets left in earlier years, under investing."},
    {k:"dinv", label:"Increase in inventory", v:[-20,-10], kind:"line", group:"Operating", what:"More stock on the shelves means cash spent on goods not yet sold.", how:"Inventory 140 − 120 = 20 more tied up.", tells:"Growth needs stock; stock needs cash."},
    {k:"drec", label:"Increase in receivables", v:[-20,-10], kind:"line", group:"Operating", what:"Sales made but not yet paid for.", how:"Receivables 100 − 80 = 20 more owed by customers.", tells:"Counted as revenue, not yet counted as cash."},
    {k:"dpay", label:"Increase in payables", v:[30,20], kind:"line", group:"Operating", what:"Suppliers were owed more at year end, so Brewline held onto cash for longer.", how:"Payables 230 − 200 = 30.", tells:"Suppliers are lending the business 30 interest-free."},
    {k:"cfo", label:"Operating cash flow", v:[425,325], kind:"sub", group:"Operating", what:"Cash generated by running the shops.", how:"315 + 120 − 20 − 20 + 30 = 425.", tells:"Higher than net income because depreciation is not cash. Cash conversion: 425 ÷ 315 = 135%."},
    {k:"capex", label:"Capital expenditure", v:[-260,-200], kind:"line", group:"Investing", what:"Cash spent on new shop fit-outs and machines.", how:"Two new shops plus replacement machines.", tells:"Free cash flow: 425 − 260 = 165. Roughly 120 of this capex just replaces what wore out; the rest is growth."},
    {k:"cfi", label:"Investing cash flow", v:[-260,-200], kind:"sub", group:"Investing", what:"Net cash into or out of long-lived assets.", how:"Only capex this year; nothing was sold.", tells:"A growing chain spends here every year."},
    {k:"rep", label:"Loan repayment", v:[-100,0], kind:"line", group:"Financing", what:"Cash paid back to the bank on the term loan.", how:"600 → 500 on the balance sheet.", tells:"Only the principal is here; the 60 of interest is already inside net income."},
    {k:"div", label:"Dividends paid", v:[-100,-100], kind:"line", group:"Financing", what:"Cash paid out to shareholders.", how:"10¢ × 1,000,000 shares.", tells:"Payout ratio: 100 ÷ 315 ≈ 32% of profit paid out; the rest retained."},
    {k:"cff", label:"Financing cash flow", v:[-200,-100], kind:"sub", group:"Financing", what:"Net cash between the company and its funders.", how:"−100 − 100 = −200.", tells:"Negative means Brewline is returning money to lenders and owners, not raising it."},
    {k:"net", label:"Net change in cash", v:[-35,25], kind:"total", group:"Summary", what:"The three buckets added together.", how:"425 − 260 − 200 = −35.", tells:"Profit 315, cash −35. Profit is not cash."},
    {k:"open", label:"Opening cash", v:[185,160], kind:"line", group:"Summary", what:"Cash at the start of the year.", how:"Last year's closing cash.", tells:"Year 1 opened with 160 and closed with 185."},
    {k:"close", label:"Closing cash", v:[150,185], kind:"total", group:"Summary", what:"Cash at the end of the year.", how:"185 − 35 = 150.", tells:"Matches the cash line on the balance sheet. The three statements tie."}
  ]
};

// ===================== Brokie app =====================
// ===== v0.4 content: the placeholder lessons in the five launch courses, written out =====
// Appended to each unit in the same order as its old "soon" list, so existing glossary links (u, l) still hold.
const NEW_LESSONS = {
1: [
  { title:"The time value of money",
    card:{ idea:"Money today beats money tomorrow.",
      body:"The {time value of money} is the idea that money now is worth more than the same amount later, because it can be put to work in between and because waiting carries risk. It is why borrowers pay interest and savers are paid to wait. {Future value} asks what today's money becomes; {present value} asks what tomorrow's money is worth now. Every valuation in finance rests on this one idea.",
      example:"$1,000 today at 5% becomes $1,050 in a year: that is its future value. Turn it round: $1,050 in a year is worth $1,000 today at 5%. Same two numbers, two directions."},
    qs:[
      {t:"mc", q:"You can have $1,000 today or $1,000 in a year. Interest rates are 5%. Which is worth more?", opts:["$1,000 today","$1,000 in a year","They are identical","It depends only on inflation"], a:0, exp:"Today's $1,000 can earn $50 by next year. The later $1,000 cannot."},
      {t:"calc", q:"$2,000 invested at 4% for one year. Future value, in $?", a:2080, unit:"$", exp:"$2,000 × 1.04 = $2,080."},
      {t:"tf", q:"Higher interest rates make a fixed sum of money in the future worth more today.", a:false, exp:"Higher rates mean today's money grows faster, so a fixed future sum is worth less now."},
      {t:"calc", q:"You will receive $1,050 in one year. Rates are 5%. What is it worth today, in $?", a:1000, unit:"$", exp:"$1,050 ÷ 1.05 = $1,000."},
      {t:"gap", q:"Present value asks what tomorrow's money is worth ___.", opts:["today","in ten years","after tax","in gold"], a:0, exp:"Present value brings a future sum back to today's terms."}
    ]},
  { title:"Nominal vs real returns",
    card:{ idea:"The headline number is not what you keep.",
      body:"A {nominal return} is the percentage your money grew on paper. A {real return} is the growth in what it can buy, after {inflation}. Real return ≈ nominal return − inflation (strictly, (1 + nominal) ÷ (1 + inflation) − 1). A 5% nominal return with 7% inflation is a loss of about 2% in real terms, even though the balance went up.",
      example:"Sam's savings earn 5%; prices rise 3%. Real return ≈ 2%: his $10,000 becomes $10,500, but the shopping that cost $10,000 now costs $10,300. He is better off by about $200 in today's money."},
    qs:[
      {t:"calc", q:"Nominal return 8%, inflation 3%. Approximate real return, in %?", a:5, unit:"%", exp:"8% − 3% = 5%. The exact figure is 1.08 ÷ 1.03 − 1 = 4.85%; the shortcut is close enough."},
      {t:"mc", q:"Your account balance rose 4% while inflation was 6%. In real terms you:", opts:["Lost about 2% of purchasing power","Gained 4%","Gained 10%","Broke even"], a:0, exp:"4% − 6% = −2%. More money, less shopping."},
      {t:"tf", q:"A positive nominal return always means you can buy more than before.", a:false, exp:"Only if it beats inflation. 2% growth with 5% inflation buys less."},
      {t:"slider", q:"Nominal return 10%, inflation 10%. Real return, in %?", min:-10, max:10, step:1, a:0, tol:1, unit:"%", exp:"The growth was entirely eaten by rising prices: a real return of 0%."},
      {t:"gap", q:"Real return ≈ nominal return − ___", opts:["inflation","tax","fees","interest"], a:0, exp:"Inflation is the gap between the headline number and what you can actually buy."}
    ]}
],
2: [
  { title:"Opportunity cost",
    card:{ idea:"Every yes is a no to something else.",
      body:"{Opportunity cost} is the value of the best alternative you give up when you choose. Spend $300 on a weekend away and the opportunity cost is what that $300 could have done instead: cleared a card balance at 24%, or grown in an investment. It is not the price tag; it is the next best thing. Thinking in opportunity costs turns every purchase into a comparison.",
      example:"Tom has $500. Option A: a new phone. Option B: pay off $500 of card debt at 24% APR, saving about $120 of interest a year. Choosing the phone costs $500 plus the $120 he keeps paying."},
    qs:[
      {t:"mc", q:"What is the opportunity cost of a choice?", opts:["The value of the best alternative given up","The price paid","Any money borrowed","The tax on the purchase"], a:0, exp:"Opportunity cost is what you forgo, not what you pay."},
      {t:"calc", q:"You spend $1,000 instead of investing it at 6% for a year. Opportunity cost over that year, in $?", a:60, unit:"$", exp:"$1,000 × 6% = $60 of growth you gave up."},
      {t:"tf", q:"Opportunity cost only applies to money, not time.", a:false, exp:"An evening spent on one thing cannot be spent on another. Time has opportunity costs too."},
      {t:"mc", q:"Priya can clear $800 of card debt at 20% APR or put $800 in savings at 4%. Which has the higher return?", opts:["Clearing the debt (saves 20%)","Saving (earns 4%)","They are equal","Neither"], a:0, exp:"Avoiding a 20% cost beats earning 4%. Paying down expensive debt is a guaranteed 20% return."},
      {t:"gap", q:"Opportunity cost is the value of the ___ alternative you give up.", opts:["best","cheapest","first","average"], a:0, exp:"It is measured against your best other use of the money or time."}
    ]},
  { title:"Saving towards a goal (future value)",
    card:{ idea:"Work backwards from the goal.",
      body:"To save for a goal, start with the target and the date, then work out the monthly amount. Regular savings compound too: the {future value} of a series of deposits is each deposit grown for the time it has left. With interest you need less than target ÷ months, and the earliest money does most of the work. A rough rule: at 4% interest, $100 a month becomes about $6,600 in five years, not $6,000.",
      example:"Aisha wants $12,000 for a deposit in four years. Ignoring interest: $12,000 ÷ 48 = $250 a month. At 4% interest about $231 a month gets there, because the early deposits earn for years."},
    qs:[
      {t:"calc", q:"Goal $6,000 in 24 months, no interest. Monthly saving, in $?", a:250, unit:"$", exp:"$6,000 ÷ 24 = $250."},
      {t:"mc", q:"With interest, the monthly amount needed to hit a goal is:", opts:["Lower than target ÷ months","Higher than target ÷ months","Exactly target ÷ months","Impossible to know"], a:0, exp:"Interest does part of the work, so you deposit less."},
      {t:"tf", q:"The first deposit in a savings plan earns the most interest over the plan.", a:true, exp:"It has the longest time to compound. Start early beats save more."},
      {t:"calc", q:"You save $200 a month for 10 months with no interest. Total, in $?", a:2000, unit:"$", exp:"$200 × 10 = $2,000."},
      {t:"slider", q:"Saving $100 a month for 5 years at 4% interest. Roughly the final pot, in $?", min:5000, max:8000, step:100, a:6600, tol:300, unit:"$", exp:"60 deposits of $100 = $6,000, plus about $600 of interest ≈ $6,600."}
    ]}
],
3: [
  { title:"Good debt vs bad debt",
    card:{ idea:"Debt that builds versus debt that bleeds.",
      body:"{Good debt|Good debt vs bad debt} funds something that grows in value or earns income: a home, an education, a business. {Bad debt|Good debt vs bad debt} funds things that lose value, at high rates: a car on a 20% loan, holidays on a credit card. The test is two questions: what does the money buy, and what does it cost? Cheap debt for a lasting asset can be sensible; expensive debt for consumption rarely is.",
      example:"A $200,000 mortgage at 5% buys a home that may hold or grow in value. $2,000 on a card at 24% buying a holiday is gone in a week and still costs $40 a month in interest."},
    qs:[
      {t:"mc", q:"Which is most likely to be 'good' debt?", opts:["A mortgage on a home at 5%","A credit card balance for a holiday at 24%","A payday loan for a night out","Buy-now-pay-later for trainers"], a:0, exp:"A lasting asset at a low rate. The others fund consumption at high rates."},
      {t:"tf", q:"All debt is bad and should be avoided.", a:false, exp:"Cheap debt for an asset that holds value can be sensible. The test is what it buys and what it costs."},
      {t:"mc", q:"The two questions to ask before borrowing are:", opts:["What does it buy, and what does it cost?","Is it approved, and is it fast?","Who else has it, and is it trendy?","Does it have an app, and is it monthly?"], a:0, exp:"Purpose and price. Everything else is marketing."},
      {t:"calc", q:"A $3,000 car loan at 12% APR for a year, treated as simple interest. Interest, in $?", a:360, unit:"$", exp:"$3,000 × 12% = $360, on an asset that is losing value."},
      {t:"gap", q:"Bad debt typically funds things that ___ in value.", opts:["fall","rise","hold","double"], a:0, exp:"Borrowing for things that lose value leaves you paying interest on nothing."}
    ]},
  { title:"Mortgages and amortisation",
    card:{ idea:"Early payments are mostly interest.",
      body:"A {mortgage} is a long loan secured on a property. Each monthly payment is fixed, but its mix changes: {amortisation|amortisation (loan)} means early payments are mostly interest on the big balance, and later ones mostly repay the loan itself. The deposit (your own money) plus the mortgage equals the price; the loan-to-value (LTV) ratio is the loan as a share of the price. Lower LTV usually means a cheaper rate.",
      example:"$200,000 at 5% over 25 years: about $1,170 a month. In month one, interest is $200,000 × 5% ÷ 12 = $833, so only about $337 reduces the loan. After 25 years you have paid about $350,000 in total."},
    qs:[
      {t:"calc", q:"House price $250,000, deposit $50,000. Mortgage, in $?", a:200000, unit:"$", exp:"$250,000 − $50,000 = $200,000."},
      {t:"calc", q:"Mortgage $200,000 on a $250,000 house. Loan-to-value, in %?", a:80, unit:"%", exp:"200 ÷ 250 = 80% LTV."},
      {t:"mc", q:"In the first year of a 25-year mortgage, most of each payment goes to:", opts:["Interest","Repaying the loan","Fees","Insurance"], a:0, exp:"The balance is at its largest, so the interest slice is too. The capital slice grows over time."},
      {t:"calc", q:"$180,000 mortgage at 4%. Interest in the first month (balance × rate ÷ 12), in $?", a:600, unit:"$", exp:"$180,000 × 4% = $7,200 a year, ÷ 12 = $600."},
      {t:"tf", q:"A lower loan-to-value ratio usually gets a cheaper mortgage rate.", a:true, exp:"More of your own money in the house means less risk for the lender."}
    ]}
],
4: [
  { title:"Index funds and ETFs",
    card:{ idea:"Buy the whole market for the price of a coffee.",
      body:"An {index fund} holds every company in an {index} such as the FTSE 100 or S&P 500, in proportion, so you get the market's return without picking winners. An {ETF} (exchange-traded fund) is an index fund that trades on the stock exchange like a share, so you can buy it any time the market is open. Both are cheap, diversified and the default choice for most long-term investors.",
      example:"Instead of choosing between 500 American companies, Ola buys one S&P 500 ETF for $80 a unit. She now owns a tiny slice of all 500, and her fund rises and falls with the index."},
    qs:[
      {t:"mc", q:"What does an index fund do?", opts:["Holds every company in an index, in proportion","Picks the ten best companies","Guarantees a fixed return","Lends money to the government"], a:0, exp:"It copies the index rather than trying to beat it."},
      {t:"tf", q:"An ETF can be bought and sold during the trading day like a share.", a:true, exp:"That is the 'exchange-traded' part. Traditional funds price once a day."},
      {t:"mc", q:"The main advantage of index funds over picking individual shares is:", opts:["Instant diversification at low cost","Higher guaranteed returns","No risk of loss","They never fall in value"], a:0, exp:"One purchase spreads you across hundreds of companies for a tiny fee. Returns are not guaranteed."},
      {t:"calc", q:"An index fund tracks a market that returns 7%. The fund charges 0.2%. Your return, in % (one decimal)?", a:6.8, unit:"%", exp:"7% − 0.2% = 6.8%."},
      {t:"gap", q:"An ETF is an index fund that trades on a stock ___.", opts:["exchange","account","app","register"], a:0, exp:"Exchange-traded fund: bought and sold on the exchange."}
    ]},
  { title:"Fees and their long-run cost",
    card:{ idea:"Small fees, huge bills.",
      body:"Investment {fees} are charged as a percentage every year, whether you make money or not. 1% sounds small, but it comes off your return every year and compounds against you. Over 30 years a 1% fee can eat about a quarter of your final pot. Look for the total: fund charge, platform fee and trading costs together.",
      example:"$10,000 grows at 7% for 30 years to about $76,000. At 6% (after a 1% fee) it reaches about $57,000. The 1% fee cost $19,000, a quarter of the pot."},
    qs:[
      {t:"calc", q:"Fund return 8%, total fees 1.5%. Your net return, in % (one decimal)?", a:6.5, unit:"%", exp:"8% − 1.5% = 6.5%, every single year."},
      {t:"mc", q:"Why do fees matter so much over long periods?", opts:["They compound against you every year","They are only charged in good years","They are refunded at the end","They are tax-deductible"], a:0, exp:"A fee reduces the base that compounds, year after year."},
      {t:"tf", q:"A fund charging 2% a year must beat a 0.2% fund by 1.8% a year just to match it after fees.", a:true, exp:"2.0% − 0.2% = 1.8% of extra performance needed every year, just to draw level."},
      {t:"slider", q:"$10,000 at 7% for 30 years is about $76,000. At 6% (after a 1% fee), roughly how much, in $?", min:40000, max:80000, step:1000, a:57000, tol:4000, unit:"$", exp:"$10,000 × 1.06^30 ≈ $57,000. One percentage point cost about $19,000."},
      {t:"gap", q:"Fees are charged every year whether or not the fund makes ___.", opts:["money","trades","news","dividends"], a:0, exp:"A percentage fee comes off regardless of performance."}
    ]},
  { title:"Volatility and time horizon",
    card:{ idea:"Short-term noise, long-term signal.",
      body:"{Volatility} is how much an investment's price swings. Shares can fall 20% in a year and still beat cash over 20 years. Your {time horizon} is how long until you need the money. Long horizon: you can ride out the swings, so more in shares makes sense. Short horizon: a bad year could hit just when you need the cash, so hold more in cash and bonds.",
      example:"Ella needs $5,000 for a flat deposit next year: cash savings, no drama. Leo is 25 and saving for retirement in 40 years: mostly shares, because a crash in year three is irrelevant by year forty."},
    qs:[
      {t:"mc", q:"Volatility is:", opts:["How much an investment's price swings","The fee a fund charges","A guaranteed loss","The interest on a bond"], a:0, exp:"Volatility measures the size of the ups and downs, not the direction."},
      {t:"tf", q:"Money you need next year should mostly be in shares.", a:false, exp:"A one-year horizon cannot absorb a 20% drop. Keep it in cash or short-term bonds."},
      {t:"mc", q:"Why can a long time horizon justify holding more shares?", opts:["Short-term falls have time to recover","Shares never fall over long periods","Fees disappear after ten years","Inflation stops"], a:0, exp:"Time smooths the swings. It does not remove risk; it gives recoveries room."},
      {t:"calc", q:"A fund falls 20% then rises 25%. Starting from $1,000, what is it worth, in $?", a:1000, unit:"$", exp:"$1,000 × 0.8 = $800; $800 × 1.25 = $1,000. A fall needs a bigger rise to recover."},
      {t:"gap", q:"Your time ___ is how long until you need the money.", opts:["horizon","value","limit","zone"], a:0, exp:"Horizon: the longer it is, the more volatility you can tolerate."}
    ]}
],
6: [
  { title:"Depreciation and amortisation",
    card:{ idea:"Spread the cost over the years the asset works.",
      body:"When Brewline buys a $20k espresso machine that lasts five years, charging all $20k to one year's profit would be misleading. {Depreciation|Depreciation and amortisation} spreads the cost of a physical asset over its useful life: $4k a year. {Amortisation|Depreciation and amortisation} does the same for intangible assets such as software or a brand. Both are non-cash charges: the cash left when the asset was bought.",
      example:"Brewline's shops and equipment depreciate $120k a year. Profit falls $120k each year, but no cash leaves; the cash went out as capex when the shops were fitted."},
    qs:[
      {t:"calc", q:"A $50k van lasts 5 years with no resale value. Straight-line depreciation per year, in $k?", a:10, unit:"$k", exp:"$50k ÷ 5 = $10k a year."},
      {t:"mc", q:"Depreciation is called a non-cash charge because:", opts:["The cash was spent when the asset was bought","It is paid in shares","It is refunded by the tax authority","It never affects profit"], a:0, exp:"Cash left at purchase (capex). Depreciation just spreads that cost through the income statement."},
      {t:"tf", q:"Amortisation applies to intangible assets such as software and brands.", a:true, exp:"Depreciation for physical assets, amortisation for intangibles. Same idea."},
      {t:"mc", q:"Brewline buys a $30k coffee roaster with a 10-year life. Effect on this year's EBITDA?", opts:["None: EBITDA is before depreciation","Falls $30k","Falls $3k","Rises $3k"], a:0, exp:"EBITDA excludes D&A. EBIT falls by $3k; EBITDA is untouched."},
      {t:"gap", q:"Depreciation appears in the income statement but is added back in the ___ statement.", opts:["cash flow","balance sheet","equity","tax"], a:0, exp:"Operating cash flow starts from net income and adds back non-cash charges."}
    ]},
  { title:"Free cash flow",
    card:{ idea:"The cash that is actually free.",
      body:"{Free cash flow} (FCF) is the cash a business generates after paying for operations and the investment needed to keep running: operating cash flow − {capital expenditure}. It is what is left to repay lenders, pay dividends or build up cash. Profit can be dressed up; FCF is harder to fake, which is why valuation leans on it.",
      example:"Brewline: operating cash flow $425k − capex $260k = free cash flow $165k. That $165k funded the $100k loan repayment and most of the $100k dividend; cash fell by $35k to cover the rest."},
    qs:[
      {t:"calc", q:"Operating cash flow $900k, capital expenditure $350k. Free cash flow, in $k?", a:550, unit:"$k", exp:"900 − 350 = 550."},
      {t:"mc", q:"Free cash flow is the cash left after:", opts:["Operations and capital expenditure","Dividends and buybacks","Interest only","Tax only"], a:0, exp:"FCF = operating cash flow − capex. Dividends come out of FCF, not before it."},
      {t:"tf", q:"A company can report a profit and still have negative free cash flow.", a:true, exp:"Heavy capex or growing working capital can absorb more cash than profit brings in."},
      {t:"spot", q:"Tap the line you subtract from operating cash flow to get free cash flow.", rows:[["Operating cash flow","425"],["Capital expenditure","(260)"],["Loan repayment","(100)"],["Dividends paid","(100)"]], a:1, exp:"Capex is the investment needed to keep the business running. Loans and dividends are uses of the free cash that is left."},
      {t:"gap", q:"Free cash flow = Operating cash flow − ___", opts:["capital expenditure","dividends","revenue","depreciation"], a:0, exp:"Operations in, investment out; what remains is free."}
    ]},
  { title:"Leverage and gearing",
    card:{ idea:"Borrowing amplifies everything.",
      body:"{Leverage} (also called gearing) is how much debt a company uses relative to equity or earnings. {Net debt} = borrowings − cash. Common measures: net debt ÷ EBITDA (how many years of earnings to repay the debt) and {interest cover} = EBIT ÷ interest (how comfortably earnings pay the interest). More leverage boosts returns to shareholders in good times and magnifies losses in bad times.",
      example:"Brewline: loan $500k − cash $150k = net debt $350k. Net debt ÷ EBITDA = 350 ÷ 600 = 0.6×, very light. Interest cover = EBIT 480 ÷ interest 60 = 8×: earnings cover the interest eight times over."},
    qs:[
      {t:"calc", q:"Borrowings $800k, cash $200k. Net debt, in $k?", a:600, unit:"$k", exp:"800 − 200 = 600."},
      {t:"calc", q:"Net debt $1,800k, EBITDA $600k. Net debt ÷ EBITDA, in ×?", a:3, unit:"×", exp:"1,800 ÷ 600 = 3.0×: three years of EBITDA to clear the debt."},
      {t:"calc", q:"EBIT $480k, interest $120k. Interest cover, in ×?", a:4, unit:"×", exp:"480 ÷ 120 = 4×."},
      {t:"tf", q:"Higher leverage makes a company's profits more sensitive to a downturn.", a:true, exp:"Interest must be paid whatever happens. The more debt, the less room when earnings fall."},
      {t:"mc", q:"Interest cover falls from 8× to 1.5×. A lender would see this as:", opts:["A warning: earnings barely cover interest","An improvement","Irrelevant","Proof of growth"], a:0, exp:"At 1.5× a modest fall in earnings leaves the company unable to pay its interest."}
    ]},
  { title:"Enterprise value vs equity value",
    card:{ idea:"Price of the house versus the house minus the mortgage.",
      body:"{Equity value} is what the shareholders' slice is worth: for a listed company, the {market capitalisation}. {Enterprise value} (EV) is the value of the whole business to all its funders: equity value + {net debt}. Buying a company means taking on its debt, so EV is the real price tag. EV pairs with EBIT or EBITDA (before interest); equity value pairs with net income (after interest).",
      example:"Brewline is valued at $3,000k equity. Net debt $350k. Enterprise value = 3,000 + 350 = $3,350k. EV ÷ EBITDA = 3,350 ÷ 600 ≈ 5.6×."},
    qs:[
      {t:"calc", q:"Equity value $2,000k, net debt $500k. Enterprise value, in $k?", a:2500, unit:"$k", exp:"EV = equity + net debt = 2,500."},
      {t:"calc", q:"Enterprise value $4,000k, net debt $1,000k. Equity value, in $k?", a:3000, unit:"$k", exp:"Equity = EV − net debt = 3,000."},
      {t:"mc", q:"A company has more cash than debt (net cash). Its enterprise value is:", opts:["Lower than its equity value","Higher than its equity value","Equal to its equity value","Zero"], a:0, exp:"Net debt is negative, so EV = equity − net cash."},
      {t:"tf", q:"EBITDA should be compared with enterprise value, not equity value.", a:true, exp:"EBITDA is before interest, so it belongs to lenders and shareholders together. Match it with EV."},
      {t:"gap", q:"Enterprise value = Equity value + ___", opts:["Net debt","Revenue","Dividends","Capex"], a:0, exp:"Add what the lenders are owed, net of cash in the bank."}
    ]}
],
7: [
  { title:"Dividends and buybacks",
    card:{ idea:"Two ways to hand cash back.",
      body:"Companies return cash to shareholders in two ways. A {dividend|Dividends} is cash paid per share; the {dividend yield} is the annual dividend ÷ share price. A {buyback} is the company buying its own shares and cancelling them, so each remaining share owns a bigger slice. Both reduce the company's cash; neither creates value by itself. Growth companies often pay nothing and reinvest instead.",
      example:"A share trades at $50 and pays $2 a year: dividend yield 4%. Alternatively the company buys back 5% of its shares; earnings per share rise about 5% because the same profit is split across fewer shares."},
    qs:[
      {t:"calc", q:"Share price $80, annual dividend $3.20. Dividend yield, in %?", a:4, unit:"%", exp:"3.20 ÷ 80 = 4%."},
      {t:"mc", q:"A buyback reduces the number of shares. All else equal, earnings per share:", opts:["Rise","Fall","Stay the same","Become zero"], a:0, exp:"Same profit, fewer shares, more per share."},
      {t:"tf", q:"A company must pay a dividend every year by law.", a:false, exp:"Dividends are a choice. Many growing companies pay none."},
      {t:"calc", q:"A company has 100 million shares and buys back 10 million. Shares remaining, in millions?", a:90, unit:"million", exp:"100 − 10 = 90 million."},
      {t:"gap", q:"Dividend yield = annual dividend ÷ share ___", opts:["price","count","capital","nominal"], a:0, exp:"Yield turns a cash payment into a percentage of what you paid."}
    ]},
  { title:"P/E and EV/EBITDA multiples",
    card:{ idea:"How many years of profit are you paying for?",
      body:"A multiple compares price with a measure of earnings. The {P/E ratio} = share price ÷ earnings per share (or market cap ÷ net income): a P/E of 15 means paying 15 years of current profit. {EV/EBITDA} = enterprise value ÷ EBITDA, which ignores how the company is financed, so it compares companies with different debt levels more fairly. High multiples signal expected growth, or over-pricing.",
      example:"Brewline: equity value $3,000k ÷ net income $315k = P/E of about 9.5×. EV $3,350k ÷ EBITDA $600k = EV/EBITDA of about 5.6×. A listed rival on 12× EBITDA looks pricier, or is expected to grow faster."},
    qs:[
      {t:"calc", q:"Share price $60, earnings per share $4. P/E ratio, in ×?", a:15, unit:"×", exp:"60 ÷ 4 = 15×."},
      {t:"calc", q:"Enterprise value $900m, EBITDA $100m. EV/EBITDA, in ×?", a:9, unit:"×", exp:"900 ÷ 100 = 9×."},
      {t:"mc", q:"Why do analysts use EV/EBITDA to compare companies with different debt levels?", opts:["EV and EBITDA are both before financing","It is easier to calculate","It includes dividends","It ignores inflation"], a:0, exp:"Both numbers belong to all funders, so the comparison is not distorted by how much each company borrowed."},
      {t:"tf", q:"A higher P/E always means a better company.", a:false, exp:"It means investors are paying more per dollar of current profit: expected growth, or simply an expensive share."},
      {t:"slider", q:"Market cap $1,200m, net income $80m. P/E, in ×?", min:5, max:30, step:1, a:15, tol:1, unit:"×", exp:"1,200 ÷ 80 = 15×."}
    ]},
  { title:"Indices",
    card:{ idea:"One number for the whole market.",
      body:"An {index} is a basket of shares combined into one number, so you can see how a market moved. The FTSE 100 is the 100 largest UK-listed companies; the S&P 500 covers 500 large US companies. Most indices are weighted by market capitalisation, so the biggest companies move the number most. Indices are the yardstick ({benchmark}) funds are judged against, and what index funds copy.",
      example:"The FTSE 100 rises from 7,500 to 7,650: the UK's largest companies gained 2% on average. If Ola's fund tracking it rose only 1%, it underperformed its benchmark."},
    qs:[
      {t:"calc", q:"An index moves from 8,000 to 8,400. Change, in %?", a:5, unit:"%", exp:"400 ÷ 8,000 = 5%."},
      {t:"mc", q:"In a market-cap-weighted index, which company moves the index most?", opts:["The one with the largest market value","The one with the highest share price","The oldest","The one listed first"], a:0, exp:"Weight follows size. A $200bn company counts twenty times a $10bn one."},
      {t:"tf", q:"The FTSE 100 contains the 100 largest companies listed in the UK.", a:true, exp:"Reviewed each quarter; companies move in and out as values change."},
      {t:"match", q:"Match each index to its market.", pairs:[["FTSE 100","UK's 100 largest listed companies"],["S&P 500","500 large US companies"],["Nikkei 225","Japanese shares"],["DAX","Germany's largest companies"]], exp:"Each market has a flagship index that summarises it in one number."},
      {t:"gap", q:"A fund's performance is judged against its ___ index.", opts:["benchmark","base","bonus","balance"], a:0, exp:"The benchmark is the yardstick: beat it, match it or lag it."}
    ]},
  { title:"IPOs",
    card:{ idea:"The day a company goes public.",
      body:"An {IPO} (initial public offering) is a company's first sale of shares to the public, after which they trade on an exchange. The company, or its early owners, raises money; investment banks set the price, find buyers and underwrite the deal. A share that jumps on day one suggests it was priced low; one that falls suggests the opposite. Being listed brings capital and a tradable share, but also disclosure and scrutiny.",
      example:"Brewline floats 20% of its shares at $5 each, 600,000 shares, raising $3m for new stores. The remaining 80% stays with the founders, now worth $12m at the IPO price."},
    qs:[
      {t:"mc", q:"What is an IPO?", opts:["A company's first sale of shares to the public","A loan from a bank","A takeover of a rival","A dividend payment"], a:0, exp:"Initial public offering: private shares become publicly traded."},
      {t:"calc", q:"A company sells 2 million shares at $8 each in its IPO. Money raised, in $m?", a:16, unit:"$m", exp:"2m × $8 = $16m."},
      {t:"tf", q:"After an IPO, the company's shares trade on a stock exchange.", a:true, exp:"That is the point: a public market where anyone can buy and sell."},
      {t:"mc", q:"An IPO share jumps 40% on its first day. This most likely means:", opts:["It was priced lower than investors valued it","The company doubled its profit overnight","The bank overpriced it","Trading was suspended"], a:0, exp:"A big first-day pop means demand exceeded the offer price. Money was left on the table."},
      {t:"gap", q:"In an IPO, investment banks ___ the deal, guaranteeing to buy any unsold shares.", opts:["underwrite","audit","insure","delay"], a:0, exp:"Underwriting shifts the risk of an unsold offering to the banks, for a fee."}
    ]}
],
8: [
  { title:"Duration and interest-rate risk",
    card:{ idea:"Longer bonds swing harder.",
      body:"{Duration} measures how sensitive a bond's price is to interest rates: roughly, the percentage price change for a 1-point change in yields. A bond with duration 7 falls about 7% if yields rise 1 point. Longer maturity and lower coupon mean higher duration, because more of the money arrives later. It is the key risk number for any bond portfolio.",
      example:"Yields rise from 4% to 5%. A 2-year government bond (duration about 2) loses about 2%. A 20-year government bond (duration about 14) loses about 14%. Same rate move, very different damage."},
    qs:[
      {t:"calc", q:"A bond has a duration of 6. Yields rise 1 percentage point. Approximate price fall, in %?", a:6, unit:"%", exp:"Price falls about 6%: duration × change in yield."},
      {t:"mc", q:"Which bond has the highest duration?", opts:["30-year, low coupon","2-year, high coupon","1-year, zero coupon","6-month bill"], a:0, exp:"Long maturity and small coupons push the cash flows far into the future."},
      {t:"tf", q:"Duration tells you how sensitive a bond's price is to changes in interest rates.", a:true, exp:"It is the single most-used risk measure in fixed income."},
      {t:"slider", q:"Duration 10, yields fall 0.5 points. Approximate price rise, in %?", min:0, max:10, step:0.5, a:5, tol:0.5, unit:"%", exp:"10 × 0.5 = 5% gain. Falling yields are good news for bondholders."},
      {t:"gap", q:"Higher duration means the bond's price is ___ sensitive to interest rates.", opts:["more","less","not","equally"], a:0, exp:"Duration is sensitivity: higher means bigger swings."}
    ]},
  { title:"Credit ratings and spreads",
    card:{ idea:"How likely you are to get your money back, with a price attached.",
      body:"A {credit rating} grades a borrower's ability to repay: AAA is the safest, BBB− the bottom of investment grade, anything below is high yield (junk). The {credit spread} is the extra yield a bond pays over a safe government bond of the same maturity, to compensate for default risk. Weaker rating, wider spread. Spreads widen in a crisis as investors demand more for risk.",
      example:"A 10-year government bond yields 4%. A BBB-rated company's 10-year bond yields 5.5%: a spread of 1.5 points (150 basis points). A B-rated company might pay 9%, a spread of 500 basis points."},
    qs:[
      {t:"calc", q:"Government bond yield 4%. Corporate bond yield 6.5%. Credit spread, in percentage points?", a:2.5, unit:"points", exp:"6.5 − 4 = 2.5 points, or 250 basis points."},
      {t:"mc", q:"Which rating is the safest?", opts:["AAA","BBB","BB","CCC"], a:0, exp:"AAA sits at the top. Investment grade runs down to BBB−; below that is high yield."},
      {t:"tf", q:"A bond rated BB is investment grade.", a:false, exp:"BBB− is the floor. BB and below are high yield, or junk."},
      {t:"mc", q:"In a financial crisis, credit spreads usually:", opts:["Widen, as investors demand more for risk","Narrow to zero","Stay fixed by law","Turn negative"], a:0, exp:"Fear raises the price of risk: corporate yields rise relative to government bonds."},
      {t:"gap", q:"100 basis points equal ___ percentage point.", opts:["one","ten","a tenth of a","a hundred"], a:0, exp:"A basis point is 0.01%. Spreads are quoted in them."}
    ]},
  { title:"Government vs corporate bonds",
    card:{ idea:"Lend to the state or lend to a company.",
      body:"A {government bond} (a gilt in the UK, a Treasury in the US) is a loan to a government, which can raise taxes to repay, so default risk in major economies is very low and the yield sets the risk-free baseline. A {corporate bond} is a loan to a company; it pays a higher yield because the company can fail. Both lose value when rates rise. Government bonds are the safe anchor; corporates add income and risk.",
      example:"In a downturn government bonds tend to rise as investors seek safety, while corporate bonds fall as default fears grow. A portfolio holding both is steadier than either alone."},
    qs:[
      {t:"mc", q:"Why do corporate bonds yield more than government bonds?", opts:["Companies can default; major governments rarely do","Companies pay more tax","Government bonds are illegal to sell","Corporate bonds are shorter"], a:0, exp:"The extra yield is the credit spread: payment for taking default risk."},
      {t:"tf", q:"Government bonds from major economies are treated as the lowest-risk bonds available.", a:true, exp:"Governments can raise taxes to repay, so their bonds set the risk-free baseline everything else is priced from."},
      {t:"match", q:"Match each term to its meaning.", pairs:[["Gilt","UK government bond"],["Treasury","US government bond"],["Corporate bond","Loan to a company"],["Risk-free rate","Yield on the safest government debt"]], exp:"Governments set the safe baseline; companies pay a spread above it."},
      {t:"calc", q:"A government bond yields 4%. A corporate bond with a 2-point spread yields how much, in %?", a:6, unit:"%", exp:"4 + 2 = 6%."},
      {t:"mc", q:"Rates rise sharply. Which is true?", opts:["Both government and corporate bond prices fall","Only corporate bonds fall","Only government bonds fall","Neither moves"], a:0, exp:"Rate risk hits every fixed-coupon bond. Credit risk is the extra layer for corporates."}
    ]},
  { title:"The yield curve",
    card:{ idea:"Rates for every length of loan, on one line.",
      body:"The {yield curve} plots government bond yields against maturity, from 3 months to 30 years. Normally it slopes up: lenders want more to lock money away longer. It flattens when short rates rise, and inverts (short yields above long) when markets expect rates to be cut, often because a recession is coming. Banks borrow short and lend long, so the curve's shape drives their profits too.",
      example:"2-year government bond 4.5%, 10-year 4.0%: the curve is inverted. Markets expect the central bank to cut rates over the coming years, and an inverted curve has preceded most recent recessions."},
    qs:[
      {t:"mc", q:"A normal yield curve slopes:", opts:["Upwards: longer bonds yield more","Downwards","Flat","Vertically"], a:0, exp:"Lenders demand extra for tying money up longer and for the uncertainty."},
      {t:"tf", q:"An inverted yield curve means short-term yields are above long-term yields.", a:true, exp:"Short above long. It is one of the most-watched recession signals."},
      {t:"mc", q:"An inverted yield curve usually signals that markets expect:", opts:["Interest rate cuts, often with a slowdown","Rising inflation forever","A stock market boom","Higher long-term rates"], a:0, exp:"Long yields sit below short ones because investors expect rates to fall."},
      {t:"calc", q:"2-year yield 3%, 10-year yield 4.5%. Slope (10-year minus 2-year), in percentage points?", a:1.5, unit:"points", exp:"4.5 − 3 = 1.5 points: a normal, upward-sloping curve."},
      {t:"gap", q:"Banks make money by borrowing ___ and lending long.", opts:["short","abroad","gold","shares"], a:0, exp:"A steeper curve means a bigger gap between what banks pay and what they charge."}
    ]}
],
9: [
  { title:"Put options",
    card:{ idea:"The right to sell, whatever happens to the price.",
      body:"A {put option} gives the buyer the right, not the obligation, to sell the underlying at the {strike price} before expiry, for an upfront {premium|option premium}. It gains value when the price falls, so it works like insurance on a holding. The seller (writer) collects the premium and takes on the risk of having to buy at the strike. Maximum loss for the buyer: the premium.",
      example:"Shares trade at $100. Maya buys a put with a $95 strike for $3. The shares fall to $80: she can sell at $95, a gain of $15 less the $3 premium = $12. If shares rise to $120, she lets the put expire and loses only $3."},
    qs:[
      {t:"mc", q:"A put option gives its buyer the right to:", opts:["Sell at the strike price","Buy at the strike price","Receive a dividend","Vote at the AGM"], a:0, exp:"Puts are the right to sell; calls are the right to buy."},
      {t:"calc", q:"Strike $50, premium $2. Share falls to $40 at expiry. Profit per share for the put buyer, in $?", a:8, unit:"$", exp:"Payoff 50 − 40 = $10, minus premium $2 = $8."},
      {t:"tf", q:"The most a put buyer can lose is the premium paid.", a:true, exp:"If the price stays above the strike, the option expires worthless and that is that."},
      {t:"mc", q:"Which investor is most likely to buy a put?", opts:["Someone protecting a shareholding against a fall","Someone wanting to buy shares cheaply","A dividend investor","A bank lending money"], a:0, exp:"A put is insurance: it pays out when the price drops."},
      {t:"slider", q:"Strike $100, premium $5. At what share price does the put buyer break even at expiry, in $?", min:80, max:110, step:1, a:95, tol:1, unit:"$", exp:"The put must be worth $5 to repay the premium: 100 − 5 = $95."}
    ]},
  { title:"Option payoff diagrams",
    card:{ idea:"Draw the payoff and the option explains itself.",
      body:"A payoff diagram shows profit at expiry against the underlying price. Long call: flat at minus the premium until the strike, then rising one-for-one. Long put: rising as the price falls below the strike, flat at minus the premium above it. Writers have the mirror image: limited gain (the premium), potentially large losses. The break-even for a call is strike + premium; for a put, strike − premium.",
      example:"Call: strike $50, premium $4. At $50 or below: −$4. At $54: 0. At $60: +$6. Put: strike $50, premium $4. At $50 or above: −$4. At $46: 0. At $40: +$6."},
    qs:[
      {t:"calc", q:"Call option: strike $40, premium $3. Share price at expiry $50. Profit per share, in $?", a:7, unit:"$", exp:"50 − 40 = $10 payoff, minus $3 premium = $7."},
      {t:"mc", q:"Same call (strike $40, premium $3). Share price at expiry $35. The call buyer's result per share is:", opts:["Loses the $3 premium","Loses $5","Gains $5","Breaks even"], a:0, exp:"The option expires worthless; the only loss is the premium."},
      {t:"mc", q:"The break-even price for a call buyer is:", opts:["Strike + premium","Strike − premium","The strike","Zero"], a:0, exp:"The share must rise above the strike by enough to repay the premium."},
      {t:"tf", q:"An option writer's maximum gain is the premium received.", a:true, exp:"The writer keeps the premium if the option expires worthless, and can lose much more if it does not."},
      {t:"slider", q:"Put: strike $60, premium $4. Share price at expiry $48. Profit per share, in $?", min:0, max:20, step:1, a:8, tol:0, unit:"$", exp:"60 − 48 = $12 payoff, minus $4 premium = $8."}
    ]},
  { title:"Swaps",
    card:{ idea:"Trade your cash flows for someone else's.",
      body:"A {swap} is an agreement to exchange streams of payments. In an interest rate swap, one side pays a fixed rate and receives a floating rate on a notional amount; the other does the reverse. Companies use them to turn a floating-rate loan into a fixed one (certainty) or vice versa. Currency swaps exchange payments in two currencies. Only the net difference usually changes hands.",
      example:"Brewline has a $500k loan at base + 2%, currently 7%. It enters a swap: pays 6.5% fixed, receives floating base + 2%. Whatever base does, Brewline's net cost is 6.5%. If rates rise to 9% the swap pays the difference; if they fall to 5%, Brewline pays it."},
    qs:[
      {t:"mc", q:"In a plain interest rate swap, the two sides exchange:", opts:["Fixed-rate payments for floating-rate payments","Shares for bonds","Dollars for gold","Dividends for coupons"], a:0, exp:"Fixed for floating, on a notional amount that itself is never exchanged."},
      {t:"tf", q:"A company with a floating-rate loan can use a swap to lock in a fixed rate.", a:true, exp:"Pay fixed, receive floating: the floating leg cancels the loan's floating interest."},
      {t:"calc", q:"Notional $1,000k. Brewline pays 6% fixed and receives 8% floating this year. Net amount Brewline receives, in $k?", a:20, unit:"$k", exp:"(8% − 6%) × $1,000k = $20k in Brewline's favour."},
      {t:"mc", q:"Why is the notional amount in a swap not exchanged?", opts:["Only the interest difference matters","It is illegal","It is too large to transfer","It is paid in shares"], a:0, exp:"The notional is just the base for calculating payments. Only the net interest moves."},
      {t:"gap", q:"A currency swap exchanges payments in two different ___.", opts:["currencies","countries","companies","centuries"], a:0, exp:"Used by companies with revenue in one currency and debt in another."}
    ]},
  { title:"Hedging vs speculating",
    card:{ idea:"Same instrument, opposite intentions.",
      body:"{Hedging} uses a derivative to reduce a risk you already have: an airline buying fuel futures, an exporter selling dollars forward, an investor buying puts on shares they own. {Speculating} uses derivatives to take on risk in search of profit, often with leverage, so small moves produce large gains or losses. The instrument is the same; the difference is whether it offsets an existing exposure or creates a new one.",
      example:"A farmer sells wheat futures at $200 a tonne to lock in the harvest price: a hedge. A trader with no wheat buys the same futures betting prices rise: speculation. If wheat falls to $150, the farmer is protected and the trader loses $50 a tonne."},
    qs:[
      {t:"mc", q:"An airline buys jet fuel futures to fix next year's fuel cost. This is:", opts:["Hedging","Speculating","Arbitrage","Insurance fraud"], a:0, exp:"It offsets a risk the airline already carries: rising fuel prices."},
      {t:"mc", q:"A trader with no exposure to oil buys oil futures expecting a price rise. This is:", opts:["Speculating","Hedging","Diversifying","Rebalancing"], a:0, exp:"No existing risk is being offset; a new one is being taken on for profit."},
      {t:"tf", q:"A perfect hedge removes the chance of profit as well as loss on the hedged exposure.", a:true, exp:"A perfect hedge locks the outcome: no loss, but no windfall either."},
      {t:"calc", q:"A farmer sells futures at $200 a tonne. Wheat falls to $150. Gain on the futures per tonne, in $?", a:50, unit:"$", exp:"Sold at 200, can buy back at 150: $50 a tonne, offsetting the lower harvest price."},
      {t:"gap", q:"Speculators often use ___ so that small price moves produce large gains or losses.", opts:["leverage","hedges","dividends","indices"], a:0, exp:"Derivatives need only a small margin, so exposure can be many times the cash put up."}
    ]}
],
10: [
  { title:"Building a simple DCF",
    card:{ idea:"Forecast the cash, discount it, add it up.",
      body:"A {DCF} (discounted cash flow) values a business as the present value of its future {free cash flow}. Steps: forecast FCF for a few years, discount each at the {WACC|weighted average cost of capital}, then add a {terminal value} for everything beyond the forecast, usually FCF × (1 + g) ÷ (WACC − g) with a modest long-run growth rate g. The sum is enterprise value; subtract net debt for equity value.",
      example:"Forecast FCF $100k, $110k, $121k over three years, WACC 10%. PVs: 90.9 + 90.9 + 90.9 = $272.7k. Terminal value at year 3 with 2% growth: 121 × 1.02 ÷ (0.10 − 0.02) = $1,543k, PV = 1,543 ÷ 1.331 = $1,159k. EV ≈ $1,432k."},
    qs:[
      {t:"calc", q:"Free cash flow of $200k in one year, WACC 8%. Present value, in $k (one decimal)?", a:185.2, unit:"$k", exp:"200 ÷ 1.08 = $185.2k."},
      {t:"calc", q:"Final-year FCF $100k, growth 2%, WACC 10%. Terminal value at that year, in $k?", a:1275, unit:"$k", exp:"100 × 1.02 ÷ (0.10 − 0.02) = 102 ÷ 0.08 = $1,275k."},
      {t:"mc", q:"In most DCFs the terminal value is:", opts:["The largest part of the total value","A small rounding item","Always zero","Equal to net debt"], a:0, exp:"Everything beyond the forecast horizon, often 60–80% of enterprise value. Small changes in g or WACC move it a lot."},
      {t:"order", q:"Put the DCF steps in order.", items:["Forecast free cash flows","Discount each year at WACC","Add a terminal value","Sum to enterprise value","Subtract net debt for equity value"], exp:"Cash first, then discount, then the tail, then the bridge from EV to equity."},
      {t:"tf", q:"A DCF's enterprise value minus net debt gives the equity value.", a:true, exp:"Lenders are paid first; what remains belongs to shareholders."}
    ]},
  { title:"Comparable companies",
    card:{ idea:"What are similar businesses selling for?",
      body:"{Comparable companies} analysis (comps) values a business by applying the multiples at which similar listed companies trade. Pick a peer group, calculate their {EV/EBITDA} or {P/E|P/E ratio}, take the median, and multiply by your company's EBITDA or earnings. It is quick and market-based, but it inherits whatever mood the market is in, and no two companies are truly alike.",
      example:"Three listed coffee chains trade at 6×, 7× and 8× EBITDA: median 7×. Brewline's EBITDA is $600k, so EV ≈ 7 × 600 = $4,200k. Subtract net debt $350k: equity value ≈ $3,850k."},
    qs:[
      {t:"calc", q:"Peer median EV/EBITDA is 9×. Target EBITDA $500k. Implied enterprise value, in $k?", a:4500, unit:"$k", exp:"9 × 500 = $4,500k."},
      {t:"calc", q:"Implied EV $4,500k, net debt $700k. Implied equity value, in $k?", a:3800, unit:"$k", exp:"4,500 − 700 = $3,800k."},
      {t:"mc", q:"The main weakness of comparable companies analysis is:", opts:["It assumes the market has priced the peers correctly","It needs a 20-year forecast","It ignores profit","It only works for banks"], a:0, exp:"If the whole sector is overpriced, comps inherit the overpricing."},
      {t:"tf", q:"Comps use the median peer multiple because it is less distorted by one extreme company.", a:true, exp:"One outlier at 25× would drag an average up; the median shrugs it off."},
      {t:"gap", q:"Comps value a company by applying peers' ___ to its own earnings.", opts:["multiples","dividends","debts","forecasts"], a:0, exp:"Price-to-earnings, EV-to-EBITDA: the market's going rate per dollar of profit."}
    ]},
  { title:"Valuing Brewline: putting it all together",
    card:{ idea:"Two methods, one range, a judgement.",
      body:"Real valuations triangulate. A {DCF} gives an intrinsic value from Brewline's own cash flows; {comps|comparable companies} give a market value from peers. If the two disagree wildly, question the assumptions. Present the result as a range, not a point, and show the sensitivity: what happens to value if WACC is 9% or 11%, or growth 1% or 3%. The number is only as good as the story behind it.",
      example:"Brewline: DCF enterprise value about $4,000k (WACC 8%, growth 2%); comps about $4,200k at 7× EBITDA. Range $3,900k–$4,300k. Less net debt $350k: equity worth roughly $3,550k–$3,950k."},
    qs:[
      {t:"mc", q:"A DCF says $4,000k and comps say $4,200k. The best conclusion is:", opts:["A range of roughly $4,000k–$4,200k","Exactly $4,100k","The DCF is wrong","The comps are wrong"], a:0, exp:"Agreement within a few percent is reassuring. Present a range and explain the drivers."},
      {t:"mc", q:"If the DCF gave $2,000k and comps $6,000k, an analyst should first:", opts:["Re-examine the assumptions behind both","Average them","Pick the higher one","Pick the lower one"], a:0, exp:"A 3× gap means something is wrong in the forecast, the WACC or the peer group."},
      {t:"tf", q:"Raising the WACC assumption increases a DCF valuation.", a:false, exp:"A higher discount rate makes future cash worth less today, so value falls."},
      {t:"calc", q:"Enterprise value range $3,900k–$4,300k. Net debt $350k. Low end of the equity range, in $k?", a:3550, unit:"$k", exp:"3,900 − 350 = $3,550k."},
      {t:"gap", q:"Testing how the valuation changes with WACC and growth is called ___ analysis.", opts:["sensitivity","comparable","terminal","margin"], a:0, exp:"Sensitivity tables show which assumptions the answer really depends on."}
    ]}
],
11: [
  { title:"Linking the three statements",
    card:{ idea:"Net income is the hinge.",
      body:"In a linked model, net income from the income statement flows to {retained earnings} on the balance sheet and starts the cash flow statement. Depreciation reduces fixed assets and is added back to cash flow. Capex raises fixed assets and reduces cash. Changes in working capital move between the balance sheet and operating cash flow. Closing cash on the cash flow statement must equal cash on the balance sheet: if the balance sheet balances, the links work.",
      example:"Brewline: net income $315k → retained earnings rise from $385k to $600k after $100k of dividends (385 + 315 − 100 = 600). Closing cash $150k appears on both the cash flow statement and the balance sheet."},
    qs:[
      {t:"calc", q:"Opening retained earnings $385k, net income $315k, dividends $100k. Closing retained earnings, in $k?", a:600, unit:"$k", exp:"385 + 315 − 100 = 600."},
      {t:"mc", q:"Which line connects the income statement to the balance sheet?", opts:["Net income into retained earnings","Revenue into inventory","Tax into share capital","Interest into receivables"], a:0, exp:"Profit kept in the business is retained earnings; dividends leave."},
      {t:"tf", q:"In a correctly linked model, closing cash on the cash flow statement equals cash on the balance sheet.", a:true, exp:"That equality is the model's check. If it fails, a link is broken."},
      {t:"calc", q:"Opening fixed assets $1,100k, capex $260k, depreciation $120k. Closing fixed assets, in $k?", a:1240, unit:"$k", exp:"1,100 + 260 − 120 = 1,240."},
      {t:"gap", q:"Depreciation reduces profit but is added back in ___ cash flow.", opts:["operating","investing","financing","terminal"], a:0, exp:"No cash left, so the cash flow statement reverses it."}
    ]},
  { title:"Scenarios and sensitivities",
    card:{ idea:"One model, many futures.",
      body:"{Scenario analysis} runs the model under whole sets of assumptions: base, upside and downside cases. A sensitivity changes one input at a time to see how much the output moves, often shown as a table (WACC across, growth down). Together they reveal which assumptions matter and how wide the range of outcomes really is. A model with one number and no ranges is a guess with a spreadsheet attached.",
      example:"Brewline base case: 14 shops, $205k each, EV $4,000k. Downside: 12 shops, $195k each, EV $3,100k. Upside: 16 shops, $215k, EV $5,000k. The deal makes sense in two of three cases; the question is how likely the third is."},
    qs:[
      {t:"mc", q:"A sensitivity analysis changes:", opts:["One input at a time","Every input at once","The output directly","Nothing"], a:0, exp:"One lever at a time, so you can see which one matters."},
      {t:"mc", q:"A scenario analysis changes:", opts:["A whole set of assumptions together","Only the discount rate","Only revenue","The font"], a:0, exp:"Base, upside, downside: coherent stories, not single tweaks."},
      {t:"tf", q:"If a small change in one assumption swings the valuation a lot, that assumption deserves the most scrutiny.", a:true, exp:"Sensitivity shows you where to spend your research time."},
      {t:"calc", q:"Base case EV $4,000k, downside $3,100k. Downside as a percentage fall from base, in % (one decimal)?", a:22.5, unit:"%", exp:"900 ÷ 4,000 = 22.5%."},
      {t:"gap", q:"A ___ table shows the output across a grid of two inputs, such as WACC and growth.", opts:["sensitivity","pivot","league","periodic"], a:0, exp:"Two inputs, one output, every combination in view."}
    ]},
  { title:"Building a DCF in a spreadsheet",
    card:{ idea:"Inputs on top, maths in the middle, answer at the bottom.",
      body:"A clean DCF sheet has three zones. Inputs (growth, margins, capex, WACC, terminal growth) in one place, colour-coded. Calculations that reference inputs, never hard-coded numbers: revenue → EBITDA → tax → capex and working capital → free cash flow, then discount factors 1 ÷ (1 + WACC)^year. Outputs: sum of PVs + PV of terminal value = EV, less net debt = equity value. Add a check that the terminal value is a plausible share of EV.",
      example:"Year 1 FCF $100k, discount factor 1 ÷ 1.10 = 0.909, PV $90.9k. Year 2: factor 0.826, PV of $110k = $90.9k. Every cell points at the inputs block, so changing WACC to 9% re-prices the whole sheet."},
    qs:[
      {t:"calc", q:"WACC 10%. Discount factor for year 2, as a percentage (one decimal)?", a:82.6, unit:"%", exp:"1 ÷ 1.10² = 0.826, or 82.6¢ in the dollar."},
      {t:"order", q:"Put the DCF sheet's rows in order from top to bottom.", items:["Revenue","EBITDA","Free cash flow","Discount factor","Present value","Enterprise value"], exp:"Operations first, cash next, then discounting, then the total."},
      {t:"mc", q:"Why keep every assumption in one inputs block?", opts:["So one change flows everywhere and nothing is hidden","To make the file bigger","Because auditors demand colour","It makes the sheet print faster"], a:0, exp:"Hard-coded numbers buried in formulas are where models go wrong."},
      {t:"tf", q:"Hard-coding a growth rate inside a formula is good practice.", a:false, exp:"Inputs belong in the inputs block, referenced by the formula."},
      {t:"calc", q:"Sum of PVs $273k, PV of terminal value $1,159k, net debt $350k. Equity value, in $k?", a:1082, unit:"$k", exp:"273 + 1,159 = 1,432 EV; 1,432 − 350 = $1,082k."}
    ]}
],
16: [
  { title:"Inflation and the CPI",
    card:{ idea:"Inflation has an official recipe.",
      body:"Inflation is measured with a price index. The {CPI} (consumer prices index) tracks the cost of a basket of goods and services a typical household buys, weighted by how much is spent on each. Annual inflation is the percentage change in the index over a year. {Core inflation} strips out volatile food and energy to show the underlying trend. Most central banks target about 2% CPI inflation.",
      example:"The CPI stands at 130 this year, up from 125 a year ago: inflation of 4%. If energy prices drove most of that, core inflation might be only 2.5%, which is what the Bank watches most."},
    qs:[
      {t:"calc", q:"The CPI rises from 120 to 126 over a year. Inflation, in %?", a:5, unit:"%", exp:"6 ÷ 120 = 5%."},
      {t:"mc", q:"Core inflation excludes:", opts:["Food and energy","Rent and clothing","Tax and interest","Imports"], a:0, exp:"The volatile items. It shows the underlying trend central banks act on."},
      {t:"tf", q:"The CPI weights items by how much households spend on them.", a:true, exp:"Rent counts far more than cinema tickets, because it is a bigger share of spending."},
      {t:"mc", q:"Inflation falls from 6% to 4%. Prices are:", opts:["Still rising, just more slowly","Falling","Unchanged","Doubling"], a:0, exp:"Disinflation is slower rises. Only deflation is falling prices."},
      {t:"gap", q:"Most central banks' 2% inflation target is measured by the ___.", opts:["CPI","GDP","FTSE","APR"], a:0, exp:"Consumer prices index: the official basket."}
    ]},
  { title:"Fiscal policy and government debt",
    card:{ idea:"What the government spends, taxes and borrows.",
      body:"{Fiscal policy} is the government's use of spending and taxation to steer the economy. Spending more than tax revenue creates a {budget deficit}, funded by issuing bonds; the accumulated deficits are the {national debt}, usually measured as a share of GDP. Deficits support growth in a downturn but add interest costs; a rising debt-to-GDP ratio worries lenders. Monetary policy (the central bank) and fiscal policy (the government) are the two levers.",
      example:"Tax revenue $1,000bn, spending $1,100bn: a deficit of $100bn, borrowed through government bonds. National debt $2,500bn on GDP of $2,600bn is a ratio of about 96%."},
    qs:[
      {t:"calc", q:"Government revenue $900bn, spending $980bn. Deficit, in $bn?", a:80, unit:"$bn", exp:"980 − 900 = $80bn, borrowed."},
      {t:"mc", q:"A budget deficit is funded mainly by:", opts:["Issuing government bonds","Printing coins","Selling public art","Raising the base rate"], a:0, exp:"Governments borrow by selling gilts to investors."},
      {t:"calc", q:"National debt $2,400bn, GDP $3,000bn. Debt-to-GDP ratio, in %?", a:80, unit:"%", exp:"2,400 ÷ 3,000 = 80%."},
      {t:"tf", q:"Fiscal policy is set by the central bank.", a:false, exp:"The government sets fiscal policy; the central bank sets monetary policy."},
      {t:"mc", q:"In a recession, governments often:", opts:["Spend more and cut taxes, widening the deficit","Cut spending to zero","Raise the inflation target","Ban borrowing"], a:0, exp:"Stimulus supports demand when the private sector pulls back, at the cost of more debt."}
    ]},
  { title:"Currencies and exchange rates",
    card:{ idea:"The price of one currency in another.",
      body:"An {exchange rate} is the price of one currency in terms of another: £1 = $1.25 means a pound buys 1.25 dollars. A currency strengthens (appreciates) when demand for it rises: higher interest rates, strong exports, investor confidence. A weaker pound makes imports dearer, pushing up inflation, and exports cheaper for foreign buyers. Companies and investors hedge currency risk with forwards and swaps.",
      example:"£1 = $1.25. A £400 flight costs an American $500. The pound falls to $1.10: the same flight is $440 for the American, but a $1,000 laptop that cost a UK buyer £800 now costs £909."},
    qs:[
      {t:"calc", q:"£1 = $1.25. How many dollars for £200?", a:250, unit:"dollars", exp:"200 × 1.25 = $250."},
      {t:"calc", q:"£1 = $1.25. How many pounds for $500?", a:400, unit:"pounds", exp:"500 ÷ 1.25 = £400."},
      {t:"mc", q:"The pound weakens against the dollar. UK imports from the US become:", opts:["More expensive in pounds","Cheaper in pounds","Unchanged","Free"], a:0, exp:"Each pound buys fewer dollars, so dollar-priced goods cost more pounds."},
      {t:"tf", q:"Higher interest rates in a country tend to strengthen its currency.", a:true, exp:"Higher returns attract foreign money, which has to be converted into that currency first."},
      {t:"gap", q:"A currency that rises in value against others is said to ___.", opts:["appreciate","depreciate","default","inflate"], a:0, exp:"Appreciation: a stronger currency; depreciation: a weaker one."}
    ]},
  { title:"Jobs and wages",
    card:{ idea:"The labour market is where inflation gets personal.",
      body:"The {unemployment rate} is the share of people who want work and cannot find it. Low unemployment means a tight labour market: employers compete, wages rise, and higher wages can feed inflation, which is why central banks watch pay growth closely. Real wages (pay growth minus inflation) show whether workers are actually better off. Participation, the share of adults in or seeking work, matters as much as the headline rate.",
      example:"Unemployment 4%, wage growth 6%, inflation 4%: real wages up 2%, a tight market. Unemployment 8%, wage growth 2%, inflation 3%: real wages falling, a slack market where the central bank is more likely to cut rates."},
    qs:[
      {t:"calc", q:"Labour force 33 million, unemployed 1.32 million. Unemployment rate, in %?", a:4, unit:"%", exp:"1.32 ÷ 33 = 4%."},
      {t:"calc", q:"Wage growth 5%, inflation 3%. Real wage growth, in %?", a:2, unit:"%", exp:"5 − 3 = 2%: pay rises are beating prices."},
      {t:"mc", q:"A very tight labour market tends to push:", opts:["Wages and inflation up","Wages down","Interest rates to zero","Unemployment up"], a:0, exp:"Scarce workers command higher pay, which feeds through to prices."},
      {t:"tf", q:"Rising wages are always good news for central banks.", a:false, exp:"Welcome for workers, but fast pay growth can keep inflation above target."},
      {t:"gap", q:"The share of adults who are working or looking for work is the ___ rate.", opts:["participation","unemployment","inflation","interest"], a:0, exp:"Participation shows how much of the population is in the labour market at all."}
    ]}
]
};
const NEW_GLOSSARY = [
  {t:"CPI", alt:["Consumer prices index"], u:16, l:3, def:"The consumer prices index: the cost of a weighted basket of goods and services a typical household buys. Its annual change is the headline inflation rate.", ex:"CPI 125 last year, 130 this year: inflation of 4%."},
  {t:"Core inflation", u:16, l:3, def:"Inflation with volatile food and energy prices stripped out, to show the underlying trend.", ex:"Headline inflation 4% driven by energy; core inflation 2.5%."},
  {t:"Fiscal policy", u:16, l:4, def:"The government's use of spending and taxation to steer the economy. The central bank's rate-setting is monetary policy.", ex:"A tax cut in a recession is expansionary fiscal policy."},
  {t:"Budget deficit", alt:["Deficit"], u:16, l:4, def:"The gap when government spending exceeds tax revenue in a year, funded by issuing bonds.", ex:"Revenue $1,000bn, spending $1,100bn: a $100bn deficit."},
  {t:"National debt", alt:["Government debt","Public debt"], u:16, l:4, def:"The total the government owes, built up from past deficits, usually measured as a share of GDP.", ex:"Debt $2,500bn on GDP of $2,600bn: about 96% of GDP."},
  {t:"Exchange rate", u:16, l:5, def:"The price of one currency in terms of another.", ex:"£1 = $1.25: a pound buys 1.25 dollars."},
  {t:"Unemployment rate", u:16, l:6, def:"The share of the labour force (people working or looking for work) who cannot find a job.", ex:"1.32 million unemployed in a labour force of 33 million: 4%."}
];

Object.keys(NEW_LESSONS).forEach(n=>{ const u=[...UNITS_A,...UNITS_B,...UNITS_C,...UNITS_D].find(x=>x.n===+n); if(u){ u.lessons.push(...NEW_LESSONS[n]); u.soon=[]; } });
GLOSSARY.push(...NEW_GLOSSARY);
const DATA = { units:[...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D], glossary:GLOSSARY, brewline:BREWLINE };
const TIER = {
  personal:{ name:"Personal finance", c:"var(--green)", cd:"var(--green-dark)", ink:"var(--green-ink)", soft:"var(--green-soft)", hex:"#3B8860" },
  company: { name:"Company finance",  c:"var(--blue)",  cd:"var(--blue-dark)",  ink:"var(--blue-ink)",  soft:"var(--blue-soft)",  hex:"#C4603F" },
  markets: { name:"Markets",          c:"var(--purple)",cd:"var(--purple-dark)",ink:"var(--purple-ink)",soft:"var(--purple-soft)",hex:"#6E5A9C" },
  valuation:{ name:"Valuation", c:"#A8832B", cd:"#7F6220", hex:"#A8832B" },
  ib:       { name:"Investment banking", c:"#3E5A50", cd:"#2A4038", hex:"#3E5A50" },
  pe:       { name:"Private markets", c:"#9C4A6B", cd:"#73344F", hex:"#9C4A6B" },
  credit:   { name:"Credit", c:"#A5612B", cd:"#7D481E", hex:"#A5612B" },
  wealth:   { name:"Wealth", c:"#2F7A6A", cd:"#215A4E", hex:"#2F7A6A" },
  macro:    { name:"Economics", c:"#7A6A3A", cd:"#5A4E2A", hex:"#7A6A3A" },
  fintech:  { name:"Fintech", c:"#3F6E85", cd:"#2D5163", hex:"#3F6E85" }
};
Object.values(TIER).forEach(t=>{ if(!t.ink) t.ink=`color-mix(in srgb, ${t.hex} 78%, var(--fg))`; if(!t.soft) t.soft=`color-mix(in srgb, ${t.hex} 14%, var(--app))`; });

// ===== Courses: each one a full track of finance, like a professional certificate =====
const COURSES = [
  { id:"basic", title:"Basic Finance", short:"Basics", tier:"personal", icon:"wallet", level:"Beginner", units:[1,2,3,4],
    desc:"Money, budgeting, debt and your first investments.",
    long:"Start here. How money works, where your pay goes, what borrowing really costs and how investing grows wealth." },
  { id:"corporate", title:"Corporate Finance", short:"Corp Fin", tier:"company", icon:"book", level:"Intermediate", units:[5,6],
    desc:"Read financial statements and speak the language of business.",
    long:"Read a company like an analyst, all on Brewline, a fictional coffee chain: income statements, balance sheets, cash flow and the words bankers use every day." },
  { id:"valuation", title:"Valuation & Financial Modelling", short:"Valuation", tier:"valuation", icon:"list", level:"Advanced", units:[10,11],
    desc:"Discounting, WACC, DCF and building financial models.",
    long:"Put a price on a business. Discount future cash, work out the cost of capital and build the models analysts use to value companies." },
  { id:"markets", title:"Capital Markets & Securities", short:"Markets", tier:"markets", icon:"trend", level:"Intermediate", units:[7,8,9],
    desc:"Shares, bonds and derivatives: how securities are priced and traded.",
    long:"How capital markets work: shares and market cap, bonds and yields, and the futures and options built on top of them." },
  { id:"macro", title:"Economics & Central Banks", short:"Economics", tier:"macro", icon:"globe", level:"Intermediate", units:[16],
    desc:"Interest rates, inflation, GDP and the business cycle.",
    long:"The big picture every market reacts to: how central banks set rates, what GDP measures and how economies move through cycles." },
  { id:"ib", title:"Investment Banking & M&A", short:"IB & M&A", tier:"ib", soon:true, icon:"bank", level:"Advanced", units:[12],
    desc:"How banks raise capital and how companies buy each other.",
    long:"Inside the deal machine: what investment banks do, how mergers and acquisitions work and why buyers pay a premium." },
  { id:"pe", title:"Private Equity & Venture Capital", short:"PE & VC", tier:"pe", soon:true, icon:"target", level:"Advanced", units:[13],
    desc:"Funds, buyouts and how private investors make their returns.",
    long:"How private equity raises funds, buys companies with borrowed money and measures success in MOIC and IRR." },
  { id:"credit", title:"Credit & Lending", short:"Credit", tier:"credit", soon:true, icon:"shield", level:"Intermediate", units:[14],
    desc:"How lenders judge risk, size loans and protect themselves.",
    long:"Think like a lender: the five Cs of credit, leverage and interest cover, and the covenants that keep borrowers honest." },
  { id:"wealth", title:"Wealth & Portfolio Management", short:"Wealth", tier:"wealth", soon:true, icon:"pie", level:"Intermediate", units:[15],
    desc:"Asset allocation, risk and judging investment performance.",
    long:"Build and judge portfolios: choose an asset mix for a goal, rebalance it and measure returns against the risk taken." },
  { id:"fintech", title:"Fintech & Digital Assets", short:"Fintech", tier:"fintech", soon:true, icon:"card", level:"Beginner", units:[17],
    desc:"Payments, blockchains and digital money.",
    long:"How money moves in a digital world, from tapping a card to blockchains, cryptoassets and stablecoins." }
];
const GOAL_COURSES = [["basic"],["basic"],["basic"],["basic"]];
const LIVE = ()=>COURSES.filter(c=>!c.soon);
const LEVELS = [["Intern",0],["Analyst",250],["Associate",500],["Vice President",1000],["Director",2000],["Managing Director",4000]];
const MAX_HEARTS = 5, HEART_REGEN_MS = 30*60*1000, VERSION = "1.0.1";
const XP = { lesson:20, perQ:5, checkpoint:40, quick:10, review:5, examPass:100 };
const EXAM = { n:20, pass:70 };
const DEMO = false; // set false for the App Store build: hides the investor demo panel
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- utilities ----------
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtN = n=>Number(n).toLocaleString("en-GB",{maximumFractionDigits:2});
const todayStr = (d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const addDays = (s,n)=>{ const [y,m,d]=s.split("-").map(Number); return todayStr(new Date(y,m-1,d+n)); };
const shuffle = a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const lkey = (u,l)=>`${u}-${l}`;
const unitByN = n=>DATA.units.find(x=>x.n===n);
const courseById = id=>COURSES.find(c=>c.id===id);
const courseOfUnit = n=>COURSES.find(c=>c.units.includes(n)) || COURSES[0];
const moduleNo = n=>{ const c=courseOfUnit(n); return c.units.indexOf(n)+1; };
const prevUnitInCourse = n=>{ const c=courseOfUnit(n); const i=c.units.indexOf(n); return i>0 ? c.units[i-1] : null; };

// ---------- state ----------
const DEFAULT = ()=>({ onboarded:false, goal:null, daily:10, startUnit:1, unlockAll:false, done:{}, xp:0, hearts:MAX_HEARTS, heartLostAt:null,
  activeDays:[], mistakes:[], perfect:0, dark:null, seenShare:false, enrolled:null, dayLog:{}, extra:null, exams:{}, freezes:0, frozenDays:[], reminder:{on:false,time:"19:00"}, examRun:null, lessonMode:null, voice:"alice", unlimitedUntil:0, haptics:true, rate:1, heartBank:0, txDone:[] });
let S = DEFAULT();
const Store={
  get(){ try{ if(window.BrokieNative&&BrokieNative.get) return BrokieNative.get("brokie-v1"); return localStorage.getItem("brokie-v1"); }catch(e){ return null; } },
  set(v){ try{ if(window.BrokieNative&&BrokieNative.set) BrokieNative.set("brokie-v1",v); else localStorage.setItem("brokie-v1",v); }catch(e){} }
};
function load(){
  try{ const raw=Store.get(); if(raw) S={...DEFAULT(), ...JSON.parse(raw)}; }catch(e){}
  if(!Array.isArray(S.enrolled)) S.enrolled = S.onboarded ? ["basic","corporate","markets"] : [];
  if(!S.dayLog || typeof S.dayLog!=="object") S.dayLog={};
  if(!S.exams || typeof S.exams!=="object") S.exams={};
  if(!Array.isArray(S.frozenDays)) S.frozenDays=[];
  if(!S.reminder || typeof S.reminder!=="object") S.reminder={on:false,time:"19:00"};
  applyFreeze();
  if(Array.isArray(S.enrolled)) S.enrolled=S.enrolled.filter(id=>{ const c=courseById(id); return c && !c.soon; });
  const cutoff=addDays(todayStr(),-30); Object.keys(S.dayLog).forEach(d=>{ if(d<cutoff) delete S.dayLog[d]; });
}
function save(){ Store.set(JSON.stringify(S)); }
load();

function level(xp=S.xp){ let i=0; LEVELS.forEach((lv,k)=>{ if(xp>=lv[1]) i=k; }); return i; }
function applyFreeze(){
  const t=todayStr(), y=addDays(t,-1), yy=addDays(t,-2);
  const act=d=>S.activeDays.includes(d)||S.frozenDays.includes(d);
  S.freezeNote=null;
  if(!act(t) && !act(y) && act(yy) && (S.freezes||0)>0){ S.freezes--; S.frozenDays.push(y); S.freezeNote=new Date(y+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long"}); }
}
function streak(){
  const days=new Set([...S.activeDays, ...S.frozenDays]); let d=todayStr(); let n=0;
  if(!days.has(d)){ d=addDays(d,-1); if(!days.has(d)) return 0; }
  while(days.has(d)){ n++; d=addDays(d,-1); }
  return n;
}
function syncHearts(){
  if(S.hearts>=MAX_HEARTS){ S.heartLostAt=null; return; }
  if(!S.heartLostAt){ S.heartLostAt=Date.now(); save(); return; }
  const gained=Math.floor((Date.now()-S.heartLostAt)/HEART_REGEN_MS);
  if(gained>0){ S.hearts=Math.min(MAX_HEARTS,S.hearts+gained); S.heartLostAt = S.hearts>=MAX_HEARTS?null:S.heartLostAt+gained*HEART_REGEN_MS; save(); }
}
function nextHeartIn(){ if(S.hearts>=MAX_HEARTS||!S.heartLostAt) return 0; return Math.max(0,HEART_REGEN_MS-(Date.now()-S.heartLostAt)); }
function loseHeart(){ if(S.hearts<=0||unlimited()) return; if(S.heartBank>0){ S.heartBank--; save(); return; } S.hearts--; if(!S.heartLostAt) S.heartLostAt=Date.now(); save(); }
function gainHeart(n=1){ S.hearts=Math.min(MAX_HEARTS,S.hearts+n); if(S.hearts>=MAX_HEARTS) S.heartLostAt=null; save(); }

// Lesson unlocking
function nodeList(){ // flat ordered list of all nodes
  const out=[];
  DATA.units.forEach(u=>{
    u.lessons.forEach((ls,i)=>out.push({u:u.n,l:i+1,type:"lesson",title:ls.title,unit:u}));
    out.push({u:u.n,l:"cp",type:"checkpoint",title:`${u.title} checkpoint`,unit:u});
    u.soon.forEach((t,i)=>out.push({u:u.n,l:u.lessons.length+1+i,type:"soon",title:t,unit:u}));
  });
  return out;
}
function isDone(u,l){ return !!S.done[lkey(u,l)]; }
function unitLessonsDone(u){ return unitByN(u).lessons.every((_,i)=>isDone(u,i+1)); }
function courseNodes(cid){ const c=courseById(cid); return c ? nodeList().filter(n=>c.units.includes(n.u)) : []; }
function isUnlocked(n){
  if(n.type==="soon") return false;
  if(S.unlockAll) return true;
  if(n.type==="checkpoint") return unitLessonsDone(n.u);
  if(courseOfUnit(n.u).id==="basic" && n.u<S.startUnit) return true;
  if(n.u===S.startUnit && n.l===1) return true;
  if(n.l===1){ const prev=prevUnitInCourse(n.u); return prev ? isDone(prev,"cp") : true; }
  return isDone(n.u,n.l-1);
}
function currentNode(cid){
  const nodes=courseNodes(cid).filter(n=>n.type!=="soon");
  return nodes.find(n=>isUnlocked(n)&&!isDone(n.u,n.l)) || null;
}
function courseLessonsDone(cid){ const c=courseById(cid); return !!c && c.units.every(n=>unitLessonsDone(n)); }
function examState(cid){ const e=S.exams[cid]; if(e&&e.passed) return "passed"; return (courseLessonsDone(cid)||S.unlockAll) ? "open" : "locked"; }
function nodeState(n){
  if(n.type==="soon") return "soon";
  if(isDone(n.u,n.l)) return "done";
  const cur=currentNode(courseOfUnit(n.u).id);
  if(cur && cur.u===n.u && cur.l===n.l) return "current";
  return isUnlocked(n) ? "open" : "locked";
}

// ---------- SVG: icons & mascot ----------
const I = {
  flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2s.5 3-1.5 5.5S8 10 8 13a4 4 0 0 0 8 0c0-1.2-.5-2-1-2.6 0 1.1-.6 1.6-1 1.6.4-2-1.3-3.4-.5-6.5 2.8 1.6 6 4.3 6 8.5a7.5 7.5 0 0 1-15 0c0-4.6 4.5-6.2 4.5-9.5 2.4 1.2 3 3.5 3 3.5S12 4 13.5 2Z"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.3 4.5 7 4.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.7 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21Z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h6V8a3 3 0 0 0-6 0v2Z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2Z"/></svg>',
  trophy:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm10 4v3a2 2 0 0 0 2-2V7h-2ZM7 7H5v1a2 2 0 0 0 2 2V7Z"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5Z"/></svg>',
  learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"/><path d="M8 7h7M8 11h5"/></svg>',
  dict:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-1.5-1.5-3.5-2-6-2H4v14h2c2.5 0 4.5.5 6 2 1.5-1.5 3.5-2 6-2h2V4h-2c-2.5 0-4.5.5-6 2Zm0 0v14"/></svg>',
  practice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8Z"/></svg>',
  snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M4 6l16 12M4 18 20 6M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z"/></svg>',
  refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 20 4M14 4h6v6"/></svg>',
  coins:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',
  brief:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2ZM5 15l.9 2.1L8 18l-2.1.9L5 21l-.9-2.1L2 18l2.1-.9L5 15Zm14 0 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10-4-4L4 16v4ZM13 7l4 4"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="16" cy="13" r="1.3" fill="currentColor"/></svg>',
  trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h5a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H5V4ZM19 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6V4Z"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/></svg>',
  bank:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
  pie:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3.5a8.5 8.5 0 1 0 9.5 9.5H11V3.5Z"/><path d="M14.5 2.8A8.5 8.5 0 0 1 21.2 9.5h-6.7V2.8Z"/></svg>'
};
let mascotSeq=0;
// The Brokie pig: an original piggy-bank companion. Coin of possibility, cracked slot, warm eyes. Four moods.
function mascot(mood="happy", size=96){
  mascotSeq++;
  const G="#3B8860", GD="#2E6E4C", INK="#183E32", MINT="#E7F1E4", CORAL="#ED896E", GOLD="#F0CE79", GOLDD="#D9B35A", GOLDI="#8A6A12";
  const coin=(x=60,y=22,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="13" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-family="Outfit,'DM Sans',system-ui,sans-serif" font-weight="800" font-size="15" fill="${GOLDI}">$</text></g>`;
  const ears = mood==="sad"
    ? `<path d="M30 56 L22 48 L40 46 Z" fill="${GD}"/><path d="M90 56 L98 48 L80 46 Z" fill="${GD}"/>`
    : `<path d="M30 52 L24 36 L42 44 Z" fill="${GD}"/><path d="M90 52 L96 36 L78 44 Z" fill="${GD}"/>`;
  const body=`<ellipse cx="60" cy="114" rx="34" ry="4" fill="${INK}" opacity=".12"/>${ears}
    <ellipse cx="60" cy="72" rx="42" ry="34" fill="${G}" stroke="${GD}" stroke-width="2"/>
    <rect x="47" y="42" width="26" height="5" rx="2.5" fill="${INK}"/><path d="M68 47 l4 7 l-3 6" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="32" y="98" width="12" height="12" rx="5" fill="${GD}"/><rect x="76" y="98" width="12" height="12" rx="5" fill="${GD}"/>`;
  const cheeks=`<circle cx="36" cy="78" r="5" fill="${CORAL}" opacity=".55"/><circle cx="84" cy="78" r="5" fill="${CORAL}" opacity=".55"/>`;
  const snout=(dy=0)=>`<ellipse cx="60" cy="${82+dy}" rx="14" ry="10" fill="${MINT}"/><circle cx="55" cy="${82+dy}" r="2.4" fill="${INK}"/><circle cx="65" cy="${82+dy}" r="2.4" fill="${INK}"/>`;
  const eyes=(dx=0,dy=0)=>`<circle cx="${46+dx}" cy="${68+dy}" r="3.6" fill="${INK}"/><circle cx="${74+dx}" cy="${68+dy}" r="3.6" fill="${INK}"/><circle cx="${47.3+dx}" cy="${66.8+dy}" r="1.1" fill="#fff"/><circle cx="${75.3+dx}" cy="${66.8+dy}" r="1.1" fill="#fff"/>`;
  const face = {
    happy: coin()+body+cheeks+eyes()+snout()+`<path d="M50 94 q10 7 20 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    thinking: coin(60,22,-14)+body+eyes(1.5,-1.5)+snout()+`<path d="M52 94 h16" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M40 60 q6 -3 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><text x="100" y="40" text-anchor="middle" font-family="Outfit,'DM Sans',system-ui,sans-serif" font-weight="800" font-size="26" fill="${GD}">?</text>`,
    celebrating: coin(60,14)+`<path d="M38 20 l-5 -2 M82 20 l5 -2 M60 -1 v-2" stroke="${GOLDD}" stroke-width="2" stroke-linecap="round"/>`+body+cheeks+`<path d="M41 69 q5 -6 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M69 69 q5 -6 10 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+snout(-2)+`<path d="M49 91 q11 13 22 0 z" fill="${INK}"/><path d="M54 95 q6 4 12 0" fill="${CORAL}"/>
      <path d="M14 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="${G}"/><path d="M106 72l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4Z" fill="${CORAL}"/><path d="M104 22l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3Z" fill="${GOLD}"/>`,
    sad: coin(60,24,18)+body+eyes(0,1)+`<path d="M39 59 q7 2 11 5" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M81 59 q-7 2 -11 5" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`+snout(1)+`<path d="M50 98 q10 -7 20 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M84 72 q5 8 0 11 q-5 -3 0 -11Z" fill="${MINT}" stroke="${GD}" stroke-width="1"/>`
  }[mood] || "";
  return `<svg xmlns="http://www.w3.org/2000/svg" class="mascot" viewBox="-4 -6 128 128" width="${size}" height="${size}" aria-label="Brokie pig mascot, ${mood}">${face}</svg>`;
}
function heartsHTML(n, cls=""){ if(unlimited()) return `<div class="hearts ${cls}" aria-label="Unlimited hearts"><span class="pill" style="color:var(--coral)">∞ hearts</span></div>`; let s=`<div class="hearts ${cls}" aria-label="${n} of ${MAX_HEARTS} hearts">`; for(let i=0;i<MAX_HEARTS;i++) s+=`<span class="${i<n?"":"lost"}" style="color:var(--red)">${I.heart}</span>`; return s+"</div>"; }

// ---------- rendering infra ----------
const appEl = $("#app"), phoneEl = $("#phone");
let view = {name: S.onboarded ? "main" : "splash"}, tab="daily", courseOpen=null, openNode=null, dictFilter="all", dictQuery="", explTab="income", openRow=null, openEntry=null;
let scrollMemo = {}, lastScrollKey = null, navHint = null, lastViewKey = null;
function applyTheme(){
  appEl.classList.remove("theme-dark","theme-light"); if(S.dark===true) appEl.classList.add("theme-dark"); if(S.dark===false) appEl.classList.add("theme-light");
  const root=document.documentElement; if(S.dark==null) root.removeAttribute("data-theme"); else root.setAttribute("data-theme",S.dark?"dark":"light");
  const dark = S.dark===true || (S.dark==null && matchMedia("(prefers-color-scheme: dark)").matches);
  const mode = S.dark==null?"system":S.dark?"dark":"light";
  if(applyTheme.last===mode+dark) return; applyTheme.last=mode+dark;
  let m=document.querySelector('meta[name="theme-color"]'); if(!m){ m=document.createElement("meta"); m.name="theme-color"; document.head.appendChild(m); } m.content=dark?"#121413":"#F8F9F3";
  try{ if(window.BrokieNative&&BrokieNative.setTheme) BrokieNative.setTheme(dark,mode); }catch(e){}
}
try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>applyTheme()); }catch(e){}
function statusbar(){
  const t=new Date(); const hh=String(t.getHours()).padStart(2,"0"), mm=String(t.getMinutes()).padStart(2,"0");
  return `<div class="statusbar" aria-hidden="true"><span>${hh}:${mm}</span><span class="right">
  <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
  <svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor"><rect x=".5" y=".5" width="22" height="11" rx="3"/><rect x="2.5" y="2.5" width="16" height="7" rx="1.5" fill="currentColor" stroke="none"/><path d="M24.5 4v4" stroke-width="1.5"/></svg></span></div>`;
}
function scrollKey(){ return view.name==="main" ? "main:"+tab+(tab==="courses"&&courseOpen?":"+courseOpen:"") : view.name==="onboarding" ? "onb:"+onb.step : null; }
function saveScroll(){ const k=scrollKey(); const sc=$(".screen",appEl); if(k&&sc) scrollMemo[k]=sc.scrollTop; }
const SUBVIEWS=["stat","term","explorer","share","premium"];
function go(name, params={}){
  saveScroll();
  if(!navHint) navHint = SUBVIEWS.includes(name) ? "push" : (name==="main" && SUBVIEWS.includes(view.name)) ? "pop" : name==="lesson" ? "rise" : "fade";
  if(view.name==="lesson" && name!=="lesson") stStop();
  view={name,...params}; openNode=null; render();
}
function setTab(t){ saveScroll(); if(t===tab && t==="courses") courseOpen=null; tab=t; openNode=null; navHint="fade"; render(); }
// A screen animates in only when this key changes, so a tap that just updates the screen never replays an entrance.
function viewKey(){
  if(view.name==="main") return "main:"+tab+(tab==="courses"&&courseOpen?":"+courseOpen:"");
  if(view.name==="onboarding") return "onb:"+onb.step;
  if(view.name==="lesson") return "lesson:"+(L?(L.phase==="fb"?"q":L.phase)+":"+L.i:"");
  return view.name+":"+(view.k||view.t||view.kind||"");
}
function render(){
  syncHearts(); applyTheme();
  const sk=scrollKey(); if(sk && sk===lastScrollKey) saveScroll();
  let html = "";
  if(view.name==="splash") html = renderSplash();
  else if(view.name==="onboarding") html = renderOnboarding();
  else if(view.name==="main") html = renderMain();
  else if(view.name==="lesson") html = renderLesson();
  else if(view.name==="explorer") html = renderExplorer();
  else if(view.name==="premium") html = renderPremium();
  else if(view.name==="share") html = renderShare();
  else if(view.name==="stat") html = renderStat();
  else if(view.name==="term") html = renderTerm();
  const vk=viewKey(); appEl.dataset.nav = vk!==lastViewKey ? (navHint||"fade") : ""; navHint=null; lastViewKey=vk;
  appEl.innerHTML = statusbar() + html;
  const vr=$(".screen",appEl)||$(".lesson-body",appEl)||$(".st-body",appEl)||$(".finish",appEl); if(vr) vr.classList.add("view-root");
  bindCommon();
  if(sk){ const sc=$(".screen",appEl); if(sc && scrollMemo[sk]!=null) sc.scrollTop=scrollMemo[sk]; }
  lastScrollKey=sk;
  if(view.name==="splash") setTimeout(()=>{ if(view.name==="splash") go(S.onboarded?"main":"onboarding"); }, REDUCE?500:1400);
  if(view.name==="lesson") afterLessonRender();
  if(view.name==="share"){ drawShareCanvas(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{ if(view.name==="share") drawShareCanvas(); }); }
}
function bindCommon(){
  $$("[data-go]",appEl).forEach(b=>b.addEventListener("click",()=>{ const [n,p]=b.dataset.go.split(":"); go(n, p?JSON.parse(p):{}); }));
  $$("[data-tab]",appEl).forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
  $$("[data-stat]",appEl).forEach(b=>b.addEventListener("click",e=>{ e.stopPropagation(); go("stat",{k:b.dataset.stat}); }));
  $$("[data-term]",appEl).forEach(b=>b.addEventListener("click",e=>{ e.stopPropagation(); openTerm(b.dataset.term); }));
}
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.textContent=msg; appEl.appendChild(t); setTimeout(()=>t.remove(),1800); }
function overlay(inner, {centered=false, onClose=null}={}){
  closeOverlay();
  const o=document.createElement("div"); o.className="overlay"+(centered?" centered":""); o.innerHTML=inner; o.id="ovl";
  if(onClose===false) o.dataset.locked="1";
  o.addEventListener("click",e=>{ if(e.target===o && onClose!==false){ closeOverlay(); if(onClose) onClose(); } });
  $$(".popover",o).forEach(x=>x.addEventListener("click",e=>e.stopPropagation()));
  appEl.appendChild(o);
  $$("[data-close]",o).forEach(b=>b.addEventListener("click",()=>{ closeOverlay(); if(onClose) onClose(); }));
  $$("[data-term]",o).forEach(b=>b.addEventListener("click",e=>{ e.stopPropagation(); openTerm(b.dataset.term); }));
  const f=$("button,input",o); if(f) f.focus({preventScroll:true});
  return o;
}
function closeOverlay(){ const o=$("#ovl",appEl); if(o) o.remove(); }

// glossary lookup + bottom sheet
function findTerm(name){
  const k=name.trim().toLowerCase();
  return DATA.glossary.find(g=>g.t.toLowerCase()===k || (g.alt||[]).some(a=>a.toLowerCase()===k));
}
function termify(text, tierKey){
  return esc(text).replace(/\{([^}|]+)(?:\|([^}]+))?\}/g,(m,disp,key)=>{
    const g=findTerm(key||disp); if(!g) return disp;
    return `<button class="term" data-term="${esc(g.t)}" title="Open in Dictionary">${disp}</button>`;
  });
}
function entryHTML(g, {link=true}={}){
  const u=unitByN(g.u); const tier=u?u.tier:"personal";
  const lesson = u && u.lessons[g.l-1] ? u.lessons[g.l-1].title : (u && u.soon[g.l-1-u.lessons.length]) || "";
  return `<div class="entry-body">
    <div>${esc(g.def)}</div>
    ${g.f?fxHTML(g.f):""}
    <div class="ex-line"><b>Example:</b> ${esc(g.ex)}</div>
    ${link&&courseOfUnit(g.u).soon?`<span class="muted small">Taught in ${esc(courseOfUnit(g.u).short)} · coming soon</span>`:link?`<button class="link" style="text-align:left" data-lesson="${g.u}:${g.l}">Learn it in: ${esc(courseOfUnit(g.u).short)} · Module ${moduleNo(g.u)}, Lesson ${g.l}${lesson?` · ${esc(lesson)}`:""} →</button>`:""}
  </div>`;
}
function openTerm(name){
  const g=findTerm(name); if(!g) return;
  const u=unitByN(g.u);
  const o=overlay(`<div class="sheet" role="dialog" aria-label="${esc(g.t)}"><div class="grab"></div>
    <div class="row" style="justify-content:space-between;margin-bottom:6px"><h3 style="font-size:22px">${esc(g.t)}</h3><span class="tag" style="font-size:11px;font-weight:800;padding:3px 8px;border-radius:999px;color:#fff;background:${TIER[u.tier].c}">${esc(courseOfUnit(g.u).short)}</span></div>
    ${entryHTML(g,{link:view.name!=="lesson"})}
    <button class="btn ghost" data-close style="margin-top:8px">Close</button></div>`);
  const lk=$("[data-lesson]",o); if(lk) lk.addEventListener("click",()=>{ const [uu,ll]=$("[data-lesson]",o).dataset.lesson.split(":").map(Number); closeOverlay(); jumpToLesson(uu,ll); });
}
function jumpToLesson(u,l){
  if(courseOfUnit(u).soon){ toast("That course is coming soon"); return; }
  saveScroll(); view={name:"main"}; tab="courses"; courseOpen=courseOfUnit(u).id;
  openNode = lkey(u,l); render();
  const el=$(`[data-node="${lkey(u,l)}"]`,appEl); if(el) el.scrollIntoView({block:"center",behavior:REDUCE?"auto":"smooth"});
}

// ---------- Splash ----------
function renderSplash(){
  return `<div class="splash"><div>${mascot("happy",120)}</div><div class="wordmark">brokie<span class="dot">.</span></div><div class="tagline">A master's in finance, three minutes a day.</div></div>`;
}

// ---------- Onboarding ----------
let onb = {step:0, goal:null, daily:10, courses:["basic"]};
function renderOnboarding(){
  const steps = `<div class="steps">${[0,1,2].map(i=>`<i class="${i<=onb.step?"on":""}"></i>`).join("")}</div>`;
  const goals=[["Understand my money",I.wallet,"Budgets, debt, what your payslip means"],["Start investing",I.trend,"Risk, return and how markets work"],["Learn finance for my career",I.brief,"Read statements like an analyst"],["Just curious",I.spark,"Pick and mix, no pressure"]];
  let body="";
  if(onb.step===0) body=`<h1>What brings you to Brokie?</h1><p class="muted">We will shape your path around it.</p>
    <div class="stack">${goals.map((g,i)=>`<button class="choice ${onb.goal===i?"sel":""}" data-goal="${i}"><span class="ic">${g[1]}</span><span>${g[0]}<span class="sub">${g[2]}</span></span></button>`).join("")}</div>
    <div class="spacer"></div><button class="btn" id="onbNext" ${onb.goal==null?"disabled":""}>Continue</button>`;
  if(onb.step===1) body=`<h1>How much time a day?</h1><p class="muted">Three minutes is a lesson. Fifteen is a chapter.</p>
    <div class="stack">${[[5,"Casual","One lesson a day"],[10,"Regular","Two lessons a day"],[15,"Serious","A unit a week"]].map(d=>`<button class="choice ${onb.daily===d[0]?"sel":""}" data-daily="${d[0]}"><span class="ic" style="font-family:var(--font-head);font-weight:900">${d[0]}</span><span>${d[1]}<span class="sub">${d[0]} minutes · ${d[2]}</span></span></button>`).join("")}</div>
    <div class="spacer"></div><button class="btn" id="onbNext">Continue</button>`;
  if(onb.step===2) body=`<h1>Pick your courses</h1><p class="muted">Basic Finance is the place to start. Add any others you like. You can change this any time.</p>
    <div class="stack">${LIVE().map(c=>{ const t=TIER[c.tier], sel=onb.courses.includes(c.id); return `<button class="choice ${sel?"sel":""}" data-course-pick="${c.id}" aria-pressed="${sel}" style="--c:${t.c}"><span class="ic" style="background:${t.c};color:#fff">${I[c.icon]}</span><span class="grow">${esc(c.title)}<span class="sub">${c.level} · ${esc(c.desc)}</span></span><span class="tick">${sel?I.check:""}</span></button>`; }).join("")}</div>
    <div class="spacer"></div>
    <button class="btn" id="onbNext" ${onb.courses.length?"":"disabled"}>Start learning · ${onb.courses.length} course${onb.courses.length===1?"":"s"}</button>
    <div class="disclaimer">Brokie is for education only. Not financial advice.</div>`;
  setTimeout(()=>{
    $$("[data-goal]",appEl).forEach(b=>b.onclick=()=>{ onb.goal=+b.dataset.goal; render(); });
    $$("[data-daily]",appEl).forEach(b=>b.onclick=()=>{ onb.daily=+b.dataset.daily; render(); });
    $$("[data-course-pick]",appEl).forEach(b=>b.onclick=()=>{ const id=b.dataset.coursePick; onb.courses = onb.courses.includes(id) ? onb.courses.filter(x=>x!==id) : [...onb.courses,id]; render(); });
    const n=$("#onbNext",appEl); if(n) n.onclick=()=>{
      if(onb.step===0 && !onb.courses.length) onb.courses=(GOAL_COURSES[onb.goal]||["basic"]).slice();
      if(onb.step<2){ saveScroll(); onb.step++; navHint="push"; render(); }
      else { S.onboarded=true; S.goal=onb.goal; S.daily=onb.daily; S.startUnit=1; S.enrolled=COURSES.map(c=>c.id).filter(id=>onb.courses.includes(id)); save(); tab="daily"; scrollMemo={}; go("main"); } };
  },0);
  return `<div class="screen"><div class="onb"><div class="row" style="gap:10px"><span class="wordmark" style="font-size:24px">brokie<span class="dot">.</span></span><div class="grow">${steps}</div></div>${body}</div></div>`;
}

// ---------- Main (tabs) ----------
function renderMain(){
  if(!["daily","courses","dict","profile"].includes(tab)) tab="daily";
  const content = tab==="daily"?renderDaily(): tab==="courses"?(courseOpen?renderCourseDetail(courseOpen):renderCourses()): tab==="dict"?renderDict(): renderProfile();
  const tabs=[["daily","Daily",I.flame],["courses","Courses",I.learn],["dict","Dictionary",I.dict],["profile","Profile",I.profile]];
  return content + `<nav class="tabbar" aria-label="Main">${tabs.map(t=>`<button class="tab ${tab===t[0]?"on":""}" data-tab="${t[0]}" aria-current="${tab===t[0]}">${t[2]}<span>${t[1]}</span></button>`).join("")}</nav>`;
}
function topbar(){
  const st=streak();
  return `<div class="topbar">
    <button class="stat flame" data-stat="streak" aria-label="Day streak: ${st}. Open streak">${I.flame}<span>${st}</span></button>
    <button class="stat xp" data-stat="xp" aria-label="${S.xp} XP. Open career level">${I.bolt}<span>${S.xp} XP</span></button>
    <button class="stat heart" data-stat="hearts" aria-label="Hearts. Open hearts">${I.heart}<span>${unlimited()?`<span class="inf">∞</span>`:S.hearts}</span></button>
  </div>`;
}
const TIPS = [
  "Compound interest is the only free lunch. It just takes thirty years to serve.",
  "Revenue is vanity, profit is sanity, cash is reality. Brewline learnt that the hard way.",
  "If a number has no $ or % next to it, ask what it is a number of.",
  "A budget is not a diet. It is a map.",
  "Bonds are loans wearing a suit.",
  "When rates rise, bond prices fall. Yes, every time. No, nobody finds it intuitive.",
  "The balance sheet balances. If yours does not, check who you forgot to pay.",
  "Three minutes a day beats three hours once a month. Ask any barista.",
  "Diversification: the polite word for not betting the house on one coffee chain.",
  "EBITDA is profit before the boring bits. The boring bits still have to be paid."
];
// ---- shared path rendering (course modules and the Daily ladder) ----
const OFFSETS=[0,44,70,44,0,-44,-70,-44];
function nodeHTML(n, st, x, extraLabel="", style=""){
  const key=lkey(n.u,n.l);
  const icon = st==="done"?I.check : st==="locked"||st==="soon"?I.lock : n.type==="checkpoint"?I.trophy : n.type==="review"?I.bolt : I.star;
  const isOpen=openNode===key;
  return `<div class="node-wrap ${st==="current"?"is-current":""} ${isOpen?"has-pop":""}" style="transform:translateX(${x}px);--x:${x}px;${style}" data-node="${key}">
    ${st==="current"?`<div class="start-tag" aria-hidden="true">START</div>`:""}
    <button class="node ${st} ${n.type==="checkpoint"?"check":""}" data-open="${key}" aria-label="${esc(n.title)} (${st})" aria-expanded="${isOpen}">${icon}</button>
    <div class="node-label">${extraLabel}${n.type==="soon"?"Coming soon":esc(n.title)}</div>
    ${isOpen?popoverHTML(n,st):""}
  </div>`;
}
function pathHTML(u){
  const t=TIER[u.tier]; const c=courseOfUnit(u.n);
  const nodes=nodeList().filter(n=>n.u===u.n);
  const doneCount=u.lessons.filter((_,i)=>isDone(u.n,i+1)).length;
  let html = `<div class="unit-banner" style="background:linear-gradient(135deg,${t.c},${t.cd})"><div class="eyebrow">Module ${moduleNo(u.n)}${c.units.length>1?` of ${c.units.length}`:""}</div><h2>${esc(u.title)}</h2><p>${esc(u.desc)}</p>
      <div class="row" style="margin-top:10px;position:relative;gap:8px;flex-wrap:wrap"><span class="pill" style="background:rgba(255,255,255,.18);color:#fff">${doneCount}/${u.lessons.length} lessons</span>${u.soon.length?`<span class="pill" style="background:rgba(255,255,255,.18);color:#fff">${u.soon.length} coming soon</span>`:""}</div>
      ${u.explorer?`<button class="btn" data-go="explorer">${I.book}<span>Explore Brewline's statements</span></button>`:""}</div>
      <div class="path" style="--c:${t.c};--cd:${t.cd}">`;
  nodes.forEach((n,i)=>{ html += nodeHTML(n, nodeState(n), OFFSETS[i%OFFSETS.length]); });
  return html + `</div>`;
}
function bindPath(screenId){
  setTimeout(()=>{
    $$("[data-open]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); const k=b.dataset.open; openNode = openNode===k?null:k; render(); if(openNode){ const pop=$(`[data-node="${k}"] .popover`,appEl); if(pop) pop.scrollIntoView({block:"nearest",behavior:REDUCE?"auto":"smooth"}); } });
    $$("[data-start]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); const [u,l]=b.dataset.start.split(":"); startSession(l==="cp"?"checkpoint":"lesson", +u, l==="cp"?"cp":+l); });
    $$("[data-quick]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); startSession("quick"); });
    $$(".popover",appEl).forEach(x=>x.onclick=e=>e.stopPropagation());
    const sc=$("#"+screenId,appEl); if(sc) sc.onclick=()=>{ if(openNode){ openNode=null; render(); } };
  },0);
}

// ---------- Daily: today's ladder, mixed from enrolled courses ----------
function dailyGoal(){ const base=S.daily>=15?3:S.daily>=10?2:1; const ex=(S.extra&&S.extra.d===todayStr())?S.extra.n:0; return base+ex; }
function nodeFromKey(k){ const i=k.indexOf("-"); const u=+k.slice(0,i), l=k.slice(i+1); return nodeList().find(n=>n.u===u && String(n.l)===l) || null; }
function dailyPlan(){
  const today=todayStr(), log=S.dayLog[today]||[];
  const doneKeys=log.filter(k=>k!=="quick");
  const goal=Math.max(dailyGoal(), doneKeys.length);
  const items=doneKeys.map(nodeFromKey).filter(Boolean);
  const taken=new Set(doneKeys);
  const LV={Beginner:0,Intermediate:1,Advanced:2};
  const enrolled=(S.enrolled||[]).map(courseById).filter(Boolean).sort((a,b)=>(LV[a.level]-LV[b.level])||(COURSES.indexOf(a)-COURSES.indexOf(b)));
  const queues=enrolled.map(c=>courseNodes(c.id).filter(n=>n.type!=="soon" && !isDone(n.u,n.l) && !taken.has(lkey(n.u,n.l))));
  let ci=doneKeys.length, misses=0;
  while(items.length<goal && queues.length && misses<queues.length){ const q=queues[ci%queues.length]; ci++; if(q.length){ items.push(q.shift()); misses=0; } else misses++; }
  return {items, goal, done:doneKeys.length, reviewDone:log.includes("quick"), enrolled};
}
function renderDaily(){
  const P=dailyPlan(); const tip=TIPS[(S.xp+streak())%TIPS.length];
  const goalHit=P.done>=P.goal; const pct=Math.min(100,Math.round(100*P.done/Math.max(1,P.goal)));
  const todayLog=S.dayLog[todayStr()]||[];
  let html=`${topbar()}<div class="screen pad" id="dailyScreen">
    <div class="goalcard"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="eyebrow">Today's goal</div><h2>${P.done}/${P.goal} lesson${P.goal===1?"":"s"}</h2></div><span class="pill">${S.daily} min a day</span></div>
      <div class="levelbar"><i style="width:${pct}%;background:var(--green)"></i></div>
      ${S.hearts===0?`<p class="small muted" style="margin-top:8px">Out of hearts. Practice below wins one back.</p>`:S.freezeNote?`<p class="small muted" style="margin-top:8px">A streak freeze covered ${S.freezeNote}. Your streak is safe.</p>`:""}</div>`;
  if(!P.enrolled.length){
    html+=`<div class="card center" style="margin-top:16px">${mascot("thinking",72)}<h3 style="margin-top:8px">No courses yet</h3><p class="muted small" style="margin:6px 0 14px">Pick a course to start.</p><button class="btn" data-tab="courses">Browse courses</button></div>`;
  } else {
    html+=`<div class="section-h">Today</div><div class="path">`;
    let first=true;
    P.items.forEach((n,i)=>{
      const c=courseOfUnit(n.u), t=TIER[c.tier];
      let st = todayLog.includes(lkey(n.u,n.l)) ? "done" : null;
      if(!st){ st = first ? "current" : "locked"; first=false; }
      html+=nodeHTML(n, st, OFFSETS[i%OFFSETS.length], `<span class="nl-course" style="color:${t.ink}">${esc(c.short)}</span>`, `--c:${t.c};--cd:${t.cd}`);
    });
    if(!P.items.length) html+=`<div class="card center small muted" style="width:100%">You have finished every lesson in your courses. Add another, or try the daily review.</div>`;
    const rv={u:0,l:"quick",type:"review",title:"Daily review"};
    const rst = P.reviewDone ? "done" : (first && goalHit ? "current" : (first && !P.items.length ? "current" : "locked"));
    html+=nodeHTML(rv, rst, OFFSETS[P.items.length%OFFSETS.length], `<span class="nl-course" style="color:var(--gold-ink)">Quick 5</span>`, `--c:#C9A24A;--cd:#A8832B`);
    html+=`</div>`;
    if(goalHit) html+=`<button class="btn ghost" id="moreBtn" style="margin-top:6px">${I.star}<span>Add another lesson today</span></button>`;
  }
  html+=`<div class="section-h" style="margin-top:28px">Practice</div>${practiceHTML()}</div>`;
  bindPath("dailyScreen");
  setTimeout(()=>{ const m=$("#moreBtn",appEl); if(m) m.onclick=e=>{ e.stopPropagation(); const d=todayStr(); S.extra=(S.extra&&S.extra.d===d)?{d,n:S.extra.n+1}:{d,n:1}; save(); render(); }; },0);
  return html;
}

// ---------- Courses: the catalogue and each course's modules ----------
function courseStats(c){ let total=0, done=0, soon=0; c.units.forEach(n=>{ const u=unitByN(n); total+=u.lessons.length; soon+=u.soon.length; done+=u.lessons.filter((_,i)=>isDone(n,i+1)).length; }); return {total,done,soon,pct: total?Math.round(100*done/total):0}; }
function courseCard(c){
  const t=TIER[c.tier], s=courseStats(c), on=(S.enrolled||[]).includes(c.id), cert=!!(S.exams[c.id]&&S.exams[c.id].passed);
  if(c.soon) return `<div class="course-card soon" style="--c:${t.c};--cd:${t.cd}" aria-label="${esc(c.title)}, coming soon"><span class="cic">${I[c.icon]}</span><span class="grow"><span class="lvl">${c.level}</span><h3>${esc(c.title)}</h3></span><span class="pill soon-pill">Coming soon</span></div>`;
  return `<div class="course-card" role="button" tabindex="0" data-course="${c.id}" style="--c:${t.c};--cd:${t.cd}" aria-label="${esc(c.title)}"><span class="cic">${I[c.icon]}</span><span class="grow"><span class="lvl">${c.level} · ${s.total} lessons</span><h3>${esc(c.title)}</h3>${on?`<span class="cbar"><i style="width:${s.pct}%"></i></span>`:""}</span>${cert?`<span class="pill cert-pill">${I.crown}Certified</span>`:on?`<span class="pct" style="color:${t.ink}">${s.pct}%</span>`:`<button class="enrol" data-enrol="${c.id}">Add</button>`}</div>`;
}
function enrol(id,on){ const set=new Set(S.enrolled||[]); if(on) set.add(id); else set.delete(id); S.enrolled=COURSES.map(c=>c.id).filter(x=>set.has(x)); save(); render(); toast(on?`Added to Daily: ${courseById(id).short}`:`Removed from Daily: ${courseById(id).short}. Progress kept.`); }
function renderCourses(){
  const mine=COURSES.filter(c=>(S.enrolled||[]).includes(c.id)), rest=COURSES.filter(c=>!(S.enrolled||[]).includes(c.id));
  let html=`${topbar()}<div class="screen pad" id="coursesScreen">`;
  if(mine.length) html+=`<div class="section-h">My courses</div><div class="stack">${mine.map(courseCard).join("")}</div>`;
  if(rest.length) html+=`<div class="section-h">${mine.length?"Explore more":"All courses"}</div><div class="stack">${rest.map(courseCard).join("")}</div>`;
  html+=`<p class="disclaimer" style="margin-top:18px">New lessons land every month. Brokie is for education only.</p></div>`;
  setTimeout(()=>{
    $$("[data-course]",appEl).forEach(b=>{ const open=()=>{ saveScroll(); courseOpen=b.dataset.course; openNode=null; navHint="push"; render(); }; b.onclick=open; b.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); open(); } }; });
    $$("[data-enrol]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); enrol(b.dataset.enrol,true); });
  },0);
  return html;
}
function renderCourseDetail(id){
  const c=courseById(id); if(!c||c.soon){ courseOpen=null; return renderCourses(); }
  const t=TIER[c.tier], s=courseStats(c), on=(S.enrolled||[]).includes(id);
  let html=`<div class="subhead"><button class="iconbtn" id="courseBack" aria-label="Back to courses">${I.back}</button><h2>Courses</h2><button class="stat heart" data-stat="hearts" aria-label="Hearts. Open hearts">${I.heart}<span>${unlimited()?"∞":S.hearts}</span></button></div>
  <div class="screen pad" id="courseScreen" style="padding-top:2px">
    <div class="course-hero" style="--c:${t.c};--cd:${t.cd}"><span class="cic">${I[c.icon]}</span><h2>${esc(c.title)}</h2><p>${esc(c.desc)}</p>
      <div class="eyebrow">${c.level} · ${s.done}/${s.total} lessons done</div>
      <button class="btn ${on?"on":""}" id="enrolBtn">${on?`${I.check}<span>In your Daily</span>`:`<span>Add to Daily</span>`}</button></div>`;
  c.units.forEach(n=>{ html+=pathHTML(unitByN(n)); });
  const es=examState(id), ex=S.exams[id], paused=S.examRun&&S.examRun.cid===id?S.examRun:null;
  html+=`<div class="exam ${es}" style="--c:${t.c};--cd:${t.cd}"><div class="exam-ic">${es==="passed"?I.crown:es==="locked"?I.lock:I.trophy}</div><div class="grow"><div class="eyebrow">Final exam</div><h3>${esc(c.short)} exam</h3><p class="small muted">${paused?`Paused at question ${paused.i+1} of ${paused.refs.length}.`:es==="locked"?`Finish every lesson in the course to sit it. ${s.total-s.done} to go.`:es==="passed"?`Certified · best score ${ex.best}%`:`${EXAM.n} questions from every module · ${EXAM.pass}% to pass · no hearts, no second chances`}${ex&&!ex.passed&&!paused?` · best so far ${ex.best}%`:""}</p></div>${es!=="locked"?`<button class="btn ${es==="passed"&&!paused?"ghost":"tierbtn"} sm" data-exam="${id}">${paused?"Resume":es==="passed"?"Retake":"Start exam"}</button>`:""}</div>`;
  html+=`<div class="center muted small" style="padding:20px 0 10px">${s.soon?`${s.soon} more lessons on the way in this course.`:"Every lesson in this course is live."}</div></div>`;
  bindPath("courseScreen");
  setTimeout(()=>{ $("#courseBack",appEl).onclick=()=>{ saveScroll(); courseOpen=null; openNode=null; navHint="pop"; render(); }; $("#enrolBtn",appEl).onclick=e=>{ e.stopPropagation(); enrol(id,!on); }; $$("[data-exam]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); const cid=b.dataset.exam; if(S.examRun&&S.examRun.cid===cid) startSession("exam",cid); else confirmExam(cid); }); },0);
  return html;
}
function popoverHTML(n,st){
  if(n.type==="review"){
    if(st==="locked") return `<div class="popover grey"><h4>Daily review</h4><p>Finish today's lessons to unlock a five-question review.</p></div>`;
    return `<div class="popover"><div class="eyebrow" style="color:rgba(255,255,255,.85)">Daily review</div><h4>Quick 5</h4><p>+1 heart</p><button class="btn" data-quick="1">${st==="done"?"Go again":"Start"}</button></div>`;
  }
  const u=n.unit; const q = n.type==="checkpoint" ? Math.min(8,u.lessons.length*5) : 5;
  if(st==="soon") return `<div class="popover grey"><h4>${esc(n.title)}</h4><p>Coming soon. This lesson is being written.</p></div>`;
  if(st==="locked") return `<div class="popover grey"><h4>${esc(n.title)}</h4><p>${n.type==="checkpoint"?"Finish every lesson in this unit to unlock the checkpoint.":"Complete the lesson before this one to unlock it."}</p></div>`;
  const xp = n.type==="checkpoint"? XP.checkpoint+XP.perQ*q : XP.lesson+XP.perQ*5;
  const label = st==="done"?"Review":"Start";
  return `<div class="popover"><div class="eyebrow" style="color:rgba(255,255,255,.8)">${esc(courseOfUnit(n.u).short)} · ${n.type==="checkpoint"?"Checkpoint quiz":`Lesson ${n.l} of ${u.lessons.length}`}</div><h4>${esc(n.title)}</h4>
    <button class="btn" data-start="${n.u}:${n.l}">${label}</button></div>`;
}

// ---------- Lesson engine ----------
let L=null;
function startSession(mode,u,l){
  if(S.hearts<=0 && !unlimited() && (mode==="lesson"||mode==="checkpoint")){ outOfHearts(); return; }
  if(mode==="lesson"||mode==="checkpoint"){ const cid=courseOfUnit(u).id; if(!(S.enrolled||[]).includes(cid)){ const set=new Set(S.enrolled||[]); set.add(cid); S.enrolled=COURSES.map(c=>c.id).filter(x=>set.has(x)); save(); } }
  let queue=[], title="", tier="personal";
  if(mode==="lesson"){ const un=unitByN(u), ls=un.lessons[l-1]; title=ls.title; tier=un.tier; queue=ls.qs.map((q,qi)=>({q,u,l,qi})); }
  else if(mode==="checkpoint"){ const un=unitByN(u); tier=un.tier; title=`${un.title} checkpoint`; let all=[]; un.lessons.forEach((ls,li)=>ls.qs.forEach((q,qi)=>all.push({q,u,l:li+1,qi}))); queue=shuffle(all).slice(0,Math.min(8,all.length)); }
  else if(mode==="quick"){ title="Quick 5"; let pool=[]; DATA.units.forEach(un=>un.lessons.forEach((ls,li)=>{ if(isDone(un.n,li+1)||S.unlockAll) ls.qs.forEach((q,qi)=>pool.push({q,u:un.n,l:li+1,qi})); })); if(!pool.length) DATA.units[0].lessons[0].qs.forEach((q,qi)=>pool.push({q,u:1,l:1,qi})); queue=shuffle(pool).slice(0,5); }
  else if(mode==="exam"){ const c=courseById(u); title=`${c.short} exam`; tier=c.tier; const saved=S.examRun&&S.examRun.cid===u?S.examRun:null;
    if(saved){ queue=saved.refs.map(r=>({q:unitByN(r.u).lessons[r.l-1].qs[r.qi],u:r.u,l:r.l,qi:r.qi})); }
    else { let pool=[]; c.units.forEach(n=>{ const un=unitByN(n); un.lessons.forEach((ls,li)=>ls.qs.forEach((q,qi)=>pool.push({q,u:n,l:li+1,qi}))); }); queue=shuffle(pool).slice(0,Math.min(EXAM.n,pool.length)); } }
  else if(mode==="review"){ title="Review my mistakes"; queue=shuffle(S.mistakes.map(m=>({q:unitByN(m.u).lessons[m.l-1].qs[m.qi],u:m.u,l:m.l,qi:m.qi}))).slice(0,8); }
  queue=queue.map(x=>({...x,first:true}));
  const lvBefore=level();
  L={mode,u,l,title,tier,queue,i:0,phase:mode==="lesson"?(storyOf(u,l)?"story":"card"):"q",unique:queue.length,firstCorrect:0,answered:0,correctRefs:[],lvBefore,xpGain:0,ui:{}};
  if(mode==="exam" && S.examRun && S.examRun.cid===u){ const sv=S.examRun; L.i=sv.i; L.firstCorrect=sv.firstCorrect; L.answered=sv.answered; L.correctRefs=sv.correctRefs.map(r=>({...r,first:true})); L.ord=sv.ord||{}; }
  if(L.phase==="story") L.st={i:0,mode:S.lessonMode||"watch",playing:false,ended:false,silent:false};
  go("lesson");
}
function curItem(){ return L.queue[L.i]; }
function progressPct(){ return Math.round((L.answered/L.queue.length)*100); }
function renderLesson(){
  const t=TIER[L.tier]; const item=curItem();
  const top=`<div class="lesson-top"><button class="iconbtn" id="quitBtn" aria-label="Quit lesson">${I.x}</button><div class="progress" role="progressbar" aria-valuenow="${progressPct()}" aria-valuemin="0" aria-valuemax="100" style="--c:${t.c}"><i style="width:${progressPct()}%"></i></div>${(L.mode==="lesson"||L.mode==="checkpoint")?heartsHTML(S.hearts):`<span class="pill">${L.mode==="exam"?`Exam · ${Math.min(L.i+1,L.queue.length)}/${L.queue.length}`:"Practice"}</span>`}</div>`;
  let body="", bar="";
  if(L.phase==="done") return renderFinish();
  if(L.phase==="story") return renderStory();
  if(L.phase==="card"){
    const ls=unitByN(L.u).lessons[L.l-1];
    body=`<div class="explainer fade-in" style="--c:${t.c}"><div class="eyebrow">${esc(courseOfUnit(L.u).short)} · Module ${moduleNo(L.u)} · Lesson ${L.l}</div><div class="idea" style="color:${t.ink}">${esc(ls.card.idea)}</div><div class="body">${termify(ls.card.body,L.tier)}</div><div class="ex"><b>Worked example</b>${termify(ls.card.example,L.tier)}</div></div>
      <div class="mascot-tip" style="margin-top:14px">${mascot("thinking",56)}<div class="bubble">Underlined words open the Dictionary. Tap one if you are unsure.</div></div>`;
    bar=`<div class="checkbar"><button class="btn tierbtn" id="toQs">Got it, quiz me</button></div>`;
  } else {
    body=questionHTML(item.q, t);
    if(L.phase==="q") bar=`<div class="checkbar"><button class="btn tierbtn" id="checkBtn" disabled>Check</button></div>`;
    else bar=feedbackHTML();
  }
  return `<div class="lesson" style="--c:${t.c};--cd:${t.cd}">${top}<div class="lesson-body" id="lessonBody">${body}</div>${bar}</div>`;
}
function afterLessonRender(){
  const q=$("#quitBtn",appEl); if(q) q.onclick=()=>confirmQuit();
  if(L.phase==="story"){ mountStory(); return; }
  const g=$("#toQs",appEl); if(g) g.onclick=()=>{ L.phase="q"; navHint="push"; render(); };
  const rv=$("#reviewBtn",appEl); if(rv) rv.onclick=()=>stReview();
  const c=$("#continueBtn",appEl); if(c) c.onclick=()=>continueAfterFeedback();
  if(L.phase==="q") bindQuestion(curItem().q);
  const body=$("#lessonBody",appEl); if(body) body.scrollTop=0;
}
function confirmQuit(){
  if(L.phase==="story") stPause();
  if(L.mode==="exam"){
    const cid=L.u;
    overlay(`<div class="modal">${mascot("thinking",84)}<h3>Pause the exam?</h3><p>Your place is saved. Resume from the course page whenever you like.</p><div class="stack"><button class="btn ghost" data-close>Keep going</button><button class="btn" id="pauseYes">Pause</button><button class="btn ghost" id="abandonYes" style="color:var(--red-ink)">Abandon this attempt</button></div></div>`,{centered:true});
    $("#pauseYes",appEl).onclick=()=>{ closeOverlay(); L=null; tab="courses"; courseOpen=cid; go("main"); };
    $("#abandonYes",appEl).onclick=()=>{ closeOverlay(); S.examRun=null; save(); L=null; tab="courses"; courseOpen=cid; go("main"); };
    return;
  }
  overlay(`<div class="modal">${mascot("sad",84)}<h3>Leave this lesson?</h3><p>Your progress in it will be lost. The hearts you spent stay spent.</p><div class="stack"><button class="btn ghost" data-close>Keep going</button><button class="btn red" id="quitYes">Quit</button></div></div>`,{centered:true});
  $("#quitYes",appEl).onclick=()=>{ closeOverlay(); L=null; go("main"); };
}

// Question renderers --------------------------------------------------
function questionHTML(q,t){
  const n=L.i+1;
  const hdr=`<div class="qhead"><div class="eyebrow" style="margin-top:4px">${curItem().first?"":"Second chance · "}${({mc:"Multiple choice",tf:"True or false",slider:"Guess the number",calc:"Calculate",match:"Match the pairs",order:"Order it",spot:"Spot the line",gap:"Fill the gap"})[q.t]}</div>${L.mode==="lesson"&&L.phase==="q"&&storyOf(L.u,L.l)?`<button class="relink" id="reviewBtn">${I.book}<span>Lesson</span></button>`:""}</div>`;
  if(q.t==="mc") return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="opts" role="radiogroup">${optOrder(q).map((i,pos)=>`<button class="opt" role="radio" aria-checked="false" data-opt="${i}"><span class="k">${"ABCD"[pos]}</span><span>${esc(q.opts[i])}</span></button>`).join("")}</div>`;
  if(q.t==="gap") return hdr+`<div class="gap-sentence">${esc(q.q).replace("___",`<span class="blank" id="blank">&nbsp;</span>`)}</div><div class="opts">${optOrder(q).map((i,pos)=>`<button class="opt" data-opt="${i}"><span class="k">${"ABCD"[pos]}</span><span>${esc(q.opts[i])}</span></button>`).join("")}</div>`;
  if(q.t==="tf") return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="tf"><button class="opt" data-opt="1">True</button><button class="opt" data-opt="0">False</button></div>`;
  if(q.t==="calc") return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="numwrap"><label class="numin" for="calcIn"><span>${esc(q.unit||"")}</span><input id="calcIn" type="number" inputmode="decimal" step="any" placeholder="0" autocomplete="off"></label><div class="hint">Type a number. Answers within 1% are accepted. No commas needed.</div></div>`;
  if(q.t==="slider"){ const mid=(q.min+q.max)/2; return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="sliderwrap"><div class="bigval" id="sliderVal">${fmtUnit(mid,q.unit)}</div><input type="range" id="slider" min="${q.min}" max="${q.max}" step="${q.step}" value="${mid}" aria-label="Your guess"><div class="range-ends"><span>${fmtUnit(q.min,q.unit)}</span><span>${fmtUnit(q.max,q.unit)}</span></div><div class="hint center">Slide to your best guess, then Check. We will show how close you were.</div></div>`; }
  if(q.t==="match"){ const order=shuffle(q.pairs.map((_,i)=>i)), right=shuffle(q.pairs.map((p,i)=>({i,txt:p[1]}))); L.ui={order,pos:0,done:new Set(),errors:0};
    return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="mt-term" id="mtTerm"><span class="mt-n" id="mtN">1 of ${q.pairs.length}</span><div class="eyebrow">Tap the meaning of</div><b id="mtWord">${esc(q.pairs[order[0]][0])}</b></div><div class="opts mt-opts">${right.map(x=>`<button class="opt" data-m="${x.i}"><span class="mt-tag">${I.check}<span></span></span><span>${esc(x.txt)}</span></button>`).join("")}</div>`; }
  if(q.t==="order"){ let pool=shuffle(q.items.map((x,i)=>i)); if(pool.every((v,i)=>v===i)) pool.reverse(); L.ui={pool,placed:[]};
    return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="order-list" id="orderList"></div><div class="order-pool" id="orderPool"></div><div class="hint center" style="margin-top:12px">Tap items in order. Tap a placed item to put it back.</div>`; }
  if(q.t==="spot") return hdr+`<h2 class="qtitle">${esc(q.q)}</h2><div class="mini-stmt" role="radiogroup">${q.rows.map((r,i)=>`<button class="srow" role="radio" aria-checked="false" data-opt="${i}"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></button>`).join("")}</div><div class="hint" style="margin-top:10px">Figures in $000 unless shown otherwise.</div>`;
  return "";
}
function optOrder(q){ L.ord=L.ord||{}; if(!L.ord[L.i]) L.ord[L.i]=shuffle(q.opts.map((_,i)=>i)); return L.ord[L.i]; }
function fmtUnit(v,u){ const s=fmtN(v); if(!u) return s; if(u==="$"||u==="$m"||u==="$k"||u==="$bn") return (v<0?"−":"")+"$"+fmtN(Math.abs(v))+(u==="$"?"":u.slice(1)); if(u==="%") return s+"%"; if(u==="¢") return s+"¢"; if(u==="×") return s+"×"; return s+" "+u; }
function bindQuestion(q){
  const checkBtn=$("#checkBtn",appEl); let answer=null;
  const enable=v=>{ answer=v; checkBtn.disabled=(v==null); };
  if(q.t==="mc"||q.t==="gap"||q.t==="tf"||q.t==="spot"){
    const sel=q.t==="spot"?".srow":".opt";
    $$(sel,appEl).forEach(b=>b.onclick=()=>{ $$(sel,appEl).forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-checked","false");}); b.classList.add("sel"); b.setAttribute("aria-checked","true"); enable(+b.dataset.opt); if(q.t==="gap"){ $("#blank",appEl).textContent=q.opts[+b.dataset.opt]; } });
  }
  if(q.t==="calc"){ const inp=$("#calcIn",appEl); inp.oninput=()=>enable(inp.value.trim()===""?null:parseFloat(inp.value)); inp.onkeydown=e=>{ if(e.key==="Enter"&&!checkBtn.disabled) checkBtn.click(); }; setTimeout(()=>inp.focus(),50); }
  if(q.t==="slider"){ const sl=$("#slider",appEl); enable(parseFloat(sl.value)); sl.oninput=()=>{ $("#sliderVal",appEl).textContent=fmtUnit(parseFloat(sl.value),q.unit); enable(parseFloat(sl.value)); }; }
  if(q.t==="match"){
    $$("[data-m]",appEl).forEach(b=>b.onclick=()=>{
      const ui=L.ui, idx=+b.dataset.m, want=ui.order[ui.pos]; if(b.classList.contains("done")) return;
      if(idx===want){ haptic("light"); ui.done.add(idx); b.classList.add("done"); b.disabled=true; $(".mt-tag span",b).textContent=q.pairs[idx][0]; ui.pos++;
        if(ui.pos>=q.pairs.length){ enable(ui.errors===0?1:0); setTimeout(()=>checkBtn.click(),450); }
        else { const card=$("#mtTerm",appEl); $("#mtWord",appEl).textContent=q.pairs[ui.order[ui.pos]][0]; $("#mtN",appEl).textContent=`${ui.pos+1} of ${q.pairs.length}`; card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap"); } }
      else { haptic("warning"); ui.errors++; b.classList.add("bad"); setTimeout(()=>b.classList.remove("bad"),400); }
    });
  }
  if(q.t==="order"){
    const draw=()=>{ const ui=L.ui; $("#orderList",appEl).innerHTML = ui.placed.length? ui.placed.map((idx,k)=>`<button class="opt" data-p="${k}"><span class="k">${k+1}</span><span>${esc(q.items[idx])}</span></button>`).join("") : `<div class="empty-note">Your order appears here</div>`;
      $("#orderPool",appEl).innerHTML = ui.pool.map(idx=>`<button class="opt" data-q="${idx}">${esc(q.items[idx])}</button>`).join("");
      $$("[data-q]",appEl).forEach(b=>b.onclick=()=>{ const idx=+b.dataset.q; ui.pool=ui.pool.filter(x=>x!==idx); ui.placed.push(idx); draw(); });
      $$("[data-p]",appEl).forEach(b=>b.onclick=()=>{ const k=+b.dataset.p; const idx=ui.placed.splice(k,1)[0]; ui.pool.push(idx); draw(); });
      enable(ui.pool.length===0?ui.placed.slice():null); };
    draw();
  }
  checkBtn.onclick=()=>{ if(answer==null) return; checkAnswer(q,answer); };
}
function isCorrect(q,ans){
  if(q.t==="mc"||q.t==="gap"||q.t==="spot") return ans===q.a;
  if(q.t==="tf") return (ans===1)===q.a;
  if(q.t==="calc") return Math.abs(ans-q.a) <= Math.max(Math.abs(q.a)*0.01, 0.005);
  if(q.t==="slider") return Math.abs(ans-q.a) <= q.tol;
  if(q.t==="match") return ans===1;
  if(q.t==="order") return ans.every((v,i)=>v===i);
  return false;
}
function checkAnswer(q,ans){
  const ok=isCorrect(q,ans); const item=curItem(); haptic(ok?"success":"error");
  L.last={ok,ans};
  if(item.first){ L.answered++; if(ok) L.firstCorrect++; }
  else if(ok) L.answered++;
  if(ok){ L.correctRefs.push(item); }
  else { // record mistake (deduped)
    if(!S.mistakes.some(m=>m.u===item.u&&m.l===item.l&&m.qi===item.qi)) S.mistakes.push({u:item.u,l:item.l,qi:item.qi});
    if(L.mode==="lesson"||L.mode==="checkpoint") loseHeart();
    save();
  }
  // mark UI
  if(q.t==="mc"||q.t==="gap"||q.t==="tf"){ $$(".opt",appEl).forEach(b=>{ b.disabled=true; const v=+b.dataset.opt; const right = q.t==="tf" ? ((v===1)===q.a) : v===q.a; if(right) b.classList.add("right"); else if(b.classList.contains("sel")) b.classList.add("wrong"); if(right&&ok&&!REDUCE) b.style.animation="bounce .5s ease"; }); }
  if(q.t==="spot"){ $$(".srow",appEl).forEach(b=>{ b.disabled=true; const v=+b.dataset.opt; if(v===q.a) b.classList.add("right"); else if(b.classList.contains("sel")) b.classList.add("wrong"); }); }
  if(q.t==="calc"){ $("#calcIn",appEl).disabled=true; }
  if(q.t==="slider"){ $("#slider",appEl).disabled=true; }
  $$("[data-m],[data-q],[data-p]",appEl).forEach(b=>b.disabled=true);
  L.phase="fb";
  const bar=$(".checkbar",appEl); if(bar){ const rv0=$("#reviewBtn",appEl); if(rv0) rv0.remove(); bar.outerHTML=feedbackHTML(); const c=$("#continueBtn",appEl); c.onclick=()=>continueAfterFeedback(); c.focus({preventScroll:true}); }
  const hh=$(".hearts",appEl); if(hh&&!ok&&(L.mode==="lesson"||L.mode==="checkpoint")) hh.outerHTML=heartsHTML(S.hearts,"heart-pop");
}
function feedbackHTML(){
  const q=curItem().q, {ok,ans}=L.last;
  let detail="";
  if(q.t==="slider"){ const diff=Math.abs(ans-q.a); detail=`The answer was <b>${fmtUnit(q.a,q.unit)}</b>. You said ${fmtUnit(ans,q.unit)}, ${diff===0?"spot on":"off by "+fmtUnit(diff,q.unit)}. `; }
  if(q.t==="calc"&&!ok) detail=`The answer was <b>${fmtUnit(q.a,q.unit)}</b>. `;
  if(q.t==="tf"&&!ok) detail=`It is <b>${q.a?"true":"false"}</b>. `;
  if((q.t==="mc"||q.t==="gap")&&!ok) detail=`Correct answer: <b>${esc(q.opts[q.a])}</b>. `;
  if(q.t==="spot"&&!ok) detail=`Correct line: <b>${esc(q.rows[q.a][0])}</b>. `;
  if(q.t==="order"&&!ok) detail=`Correct order: <b>${q.items.map(esc).join(" → ")}</b>. `;
  if(q.t==="match"&&!ok) detail=`All matched, with a slip or two on the way. `;
  const titles=ok?["Smart money move!","Correct.","That's it.","Nicely done."]:["A little wiser already.","Not quite.","Almost."];
  const title=titles[(L.answered+L.i)%titles.length];
  const extra = !ok && (L.mode==="lesson"||L.mode==="checkpoint") ? ` <span class="small" style="opacity:.8">−1 heart · this question comes back at the end.</span>` : "";
  return `<div class="feedback ${ok?"ok":"bad"}" role="status"><div class="row" style="align-items:flex-start"><div style="flex:none">${mascot(ok?"celebrating":"sad",56)}</div><div class="grow"><h3>${title}</h3><p>${detail}${esc(q.exp)}${extra}</p></div></div><button class="btn" id="continueBtn">Continue</button></div>`;
}
function continueAfterFeedback(){
  const item=curItem(), ok=L.last.ok;
  if(!ok && L.mode!=="exam"){ L.queue.push({...item,first:false}); }
  if(!ok && S.hearts<=0 && !unlimited() && (L.mode==="lesson"||L.mode==="checkpoint")){ outOfHearts(true); return; }
  L.i++;
  if(L.mode==="exam" && L.i<L.queue.length){ S.examRun={cid:L.u, refs:L.queue.map(x=>({u:x.u,l:x.l,qi:x.qi})), i:L.i, firstCorrect:L.firstCorrect, answered:L.answered, correctRefs:L.correctRefs.map(r=>({u:r.u,l:r.l,qi:r.qi})), ord:L.ord||{}}; save(); }
  if(L.i>=L.queue.length){ finishSession(); return; }
  L.phase="q"; navHint="push"; render();
}
function finishSession(){
  const acc=Math.round(100*L.firstCorrect/L.unique);
  let xp=0;
  if(L.mode==="lesson") xp=XP.lesson+XP.perQ*L.firstCorrect;
  if(L.mode==="checkpoint") xp=XP.checkpoint+XP.perQ*L.firstCorrect;
  if(L.mode==="quick") xp=XP.quick+2*L.firstCorrect;
  if(L.mode==="review") xp=XP.review+2*L.firstCorrect;
  if(L.mode==="exam"){ L.examPassed = acc>=EXAM.pass; xp = L.examPassed ? XP.examPass+XP.perQ*L.firstCorrect : 2*L.firstCorrect; const prev=S.exams[L.u]||{best:0,passed:false,attempts:0}; S.exams[L.u]={best:Math.max(prev.best,acc),passed:prev.passed||L.examPassed,last:acc,attempts:(prev.attempts||0)+1,at:Date.now()}; if(L.examPassed && !prev.passed){ S.freezes=Math.min(2,(S.freezes||0)+1); L.freezeEarned=true; } S.examRun=null; }
  L.xpGain=xp; S.xp+=xp;
  const today=todayStr(); L.streakBefore=streak(); if(!S.activeDays.includes(today)) S.activeDays.push(today);
  if(L.mode!=="review"){ const dk = L.mode==="quick" ? "quick" : L.mode==="exam" ? "exam:"+L.u : lkey(L.u,L.l); const arr=S.dayLog[today]||(S.dayLog[today]=[]); if(!arr.includes(dk)) arr.push(dk); }
  if(L.mode==="lesson"||L.mode==="checkpoint"){ const k=lkey(L.u,L.l); const prev=S.done[k]; S.done[k]={acc:Math.max(acc,prev?prev.acc:0),at:Date.now()}; if(acc===100) S.perfect=(S.perfect||0)+1; }
  if(L.mode==="quick"||L.mode==="review"){ L.heartBack=S.hearts<MAX_HEARTS; gainHeart(1); }
  // mistakes answered correctly on first try are cleared
  L.correctRefs.forEach(r=>{ if(r.first) S.mistakes=S.mistakes.filter(m=>!(m.u===r.u&&m.l===r.l&&m.qi===r.qi)); });
  L.lvAfter=level(); save();
  L.phase="done"; navHint="rise"; haptic("success"); render();
  if(!REDUCE && (L.mode!=="exam" || L.examPassed)) confetti();
}
function renderFinish(){
  const st=streak(); const lvUp=L.lvAfter>L.lvBefore; const t=TIER[L.tier];
  if(L.mode==="exam"){
    const c=courseById(L.u), acc=Math.round(100*L.firstCorrect/L.unique), ok=L.examPassed, ex=S.exams[L.u];
    setTimeout(()=>{ countUp($("#xpCount",appEl),L.xpGain); const s=$("#shareBtn",appEl); if(s) s.onclick=()=>go("share",{kind:"exam",title:c.title,pct:acc}); const r=$("#retakeBtn",appEl); if(r) r.onclick=()=>startSession("exam",L.u); const d=$("#doneBtn",appEl); if(d) d.onclick=()=>{ L=null; tab="courses"; courseOpen=c.id; go("main"); }; },0);
    return `<div class="finish fade-in" style="--c:${t.c};--cd:${t.cd}">${mascot(ok?"celebrating":"thinking",110)}<h2>${ok?"Exam passed!":"Not this time."}</h2><p class="muted">${esc(c.title)} · ${ok?`you are certified${ex.attempts>1?` on attempt ${ex.attempts}`:""}${L.freezeEarned?" · +1 streak freeze":""}`:`pass mark is ${EXAM.pass}%, you scored ${acc}%`}${lvUp?` · <b style="color:var(--green-ink)">Promoted to ${LEVELS[L.lvAfter][0]}!</b>`:""}</p>
    <div class="tiles"><div class="tile ${ok?"acc":""}"><div class="v">${acc}%</div><div class="l">Score · ${L.firstCorrect}/${L.unique}</div></div><div class="tile xp"><div class="v">+<span id="xpCount">0</span></div><div class="l">XP earned</div></div></div>
    ${ok?`<div class="cert"><div class="cert-ic">${I.crown}</div><div><div class="eyebrow">Brokie certificate</div><b>${esc(c.title)}</b><div class="small muted">Passed with ${acc}% · ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</div></div></div>`:`<p class="small muted" style="max-width:300px">Wrong answers are now in Practice → Review my mistakes. Clear them, then come back.</p>`}
    <div class="stack" style="width:100%">${ok?`<button class="btn gold" id="shareBtn">${I.share}<span>Share certificate</span></button>`:`<button class="btn tierbtn" id="retakeBtn">${I.refresh}<span>Retake the exam</span></button>`}<button class="btn ${ok?"tierbtn":"ghost"}" id="doneBtn">Back to the course</button></div></div>`;
  }
  const headline = L.mode==="checkpoint"?"Checkpoint cleared!": L.mode==="quick"?"Quick 5 done!": L.mode==="review"?"Mistakes reviewed!": "Lesson complete!";
  const acc=Math.round(100*L.firstCorrect/L.unique);
  setTimeout(()=>{ countUp($("#xpCount",appEl),L.xpGain); const s=$("#shareBtn",appEl); if(s) s.onclick=()=>go("share",{kind:lvUp?"level":(st%7===0&&st>0?"streak":"lesson"),title:L.title}); const c=$("#doneBtn",appEl); if(c) c.onclick=()=>{ L=null; go("main"); }; },0);
  return `<div class="finish fade-in" style="--c:${t.c};--cd:${t.cd}">${mascot("celebrating",110)}<h2>${headline}</h2><p class="muted">${esc(L.title)}${lvUp?` · <b style="color:var(--green-ink)">Promoted to ${LEVELS[L.lvAfter][0]}!</b>`:""}${L.heartBack?" · +1 heart":""}</p>
    <div class="tiles"><div class="tile xp"><div class="v">+<span id="xpCount">0</span></div><div class="l">XP earned</div></div><div class="tile acc"><div class="v">${acc}%</div><div class="l">Accuracy</div></div></div>
    <div class="streak-anim">${I.flame}<span>${st}-day streak${st>L.streakBefore?"!":""}</span></div>
    <div class="stack" style="width:100%"><button class="btn gold" id="shareBtn">${I.share}<span>Share</span></button><button class="btn tierbtn" id="doneBtn">Continue</button></div></div>`;
}
function countUp(el,to){ if(!el) return; if(REDUCE){ el.textContent=to; return; } const t0=performance.now(); const dur=900; const step=now=>{ const p=Math.min(1,(now-t0)/dur); el.textContent=Math.round(to*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
function confirmExam(cid){
  const c=courseById(cid); const s=courseStats(c); const ex=S.exams[cid];
  overlay(`<div class="modal">${mascot("thinking",84)}<h3>${esc(c.short)} exam</h3><p>${EXAM.n} questions drawn from all ${s.total} lessons. No hearts, no second chances, and the explanation shows after each answer. Score ${EXAM.pass}% or more to pass.${ex?` Best so far: ${ex.best}%.`:""}</p><div class="stack"><button class="btn tierbtn" id="examGo" style="--c:${TIER[c.tier].c};--cd:${TIER[c.tier].cd}">${I.trophy}<span>${ex&&ex.passed?"Retake the exam":"Start the exam"}</span></button><button class="btn ghost" data-close>Not yet</button></div></div>`,{centered:true});
  $("#examGo",appEl).onclick=()=>{ closeOverlay(); startSession("exam",cid); };
}
function outOfHearts(inLesson=false){
  const ms=nextHeartIn(); const mins=Math.ceil(ms/60000)||30;
  overlay(`<div class="modal">${mascot("sad",96)}<h3>Out of hearts</h3><p>Three ways back in:</p>
    <div class="stack">
      <button class="btn ghost" id="ohWait">Wait · next heart in ${mins} min</button>
      <button class="btn" id="ohPractice">Practise to earn a heart</button>
      <button class="btn ghost" id="ohShop">Get more hearts</button>
    </div></div>`,{centered:true,onClose:false});
  $("#ohShop",appEl).onclick=()=>{ closeOverlay(); L=null; go("stat",{k:"hearts"}); };
  $("#ohWait",appEl).onclick=()=>{ closeOverlay(); L=null; go("main"); };
  $("#ohPractice",appEl).onclick=()=>{ closeOverlay(); L=null; tab="daily"; go("main"); };
}

// ---------- Dictionary ----------
function renderDict(){
  const q=dictQuery.trim().toLowerCase();
  let list=DATA.glossary.filter(g=>(dictFilter==="all"||courseOfUnit(g.u).id===dictFilter) && (!q || g.t.toLowerCase().includes(q) || (g.alt||[]).some(a=>a.toLowerCase().includes(q)) || g.def.toLowerCase().includes(q)));
  list=list.slice().sort((a,b)=>a.t.localeCompare(b.t));
  let html=`<div class="screen pad"><h1 style="font-size:26px;margin:8px 0 12px">Dictionary</h1>
    <label class="search">${I.search}<input id="dictIn" type="search" placeholder="Search ${DATA.glossary.length} terms" value="${esc(dictQuery)}" aria-label="Search the dictionary"></label>
    <div class="chips"><button class="chip ${dictFilter==="all"?"on":""}" data-f="all" style="${dictFilter==="all"?"background:var(--fg);color:var(--app)":""}">All</button>${LIVE().map(c=>`<button class="chip ${dictFilter===c.id?"on":""}" data-f="${c.id}" style="${dictFilter===c.id?`background:${TIER[c.tier].c}`:""}">${esc(c.short)}</button>`).join("")}</div>`;
  if(!list.length) html+=`<div class="center muted" style="padding:40px 0">${mascot("thinking",72)}<p style="margin-top:10px">No term matches that. Try the plain-English word.</p></div>`;
  let letter="";
  list.forEach(g=>{ const L0=g.t[0].toUpperCase(); if(L0!==letter){ letter=L0; html+=`<div class="letter">${letter}</div>`; }
    const u=unitByN(g.u); const open=openEntry===g.t;
    html+=`<div class="entry"><button data-e="${esc(g.t)}"><span>${esc(g.t)}</span><span class="row" style="gap:8px"><span class="tag" style="background:${TIER[u.tier].c}">${esc(courseOfUnit(g.u).short)}</span><span class="go">${I.chev}</span></span></button></div>`; });
  html+=`</div>`;
  setTimeout(()=>{
    const inp=$("#dictIn",appEl); inp.oninput=()=>{ dictQuery=inp.value; const pos=inp.selectionStart; render(); const n=$("#dictIn",appEl); n.focus(); try{ n.setSelectionRange(pos,pos);}catch(e){} };
    $$("[data-f]",appEl).forEach(b=>b.onclick=()=>{ dictFilter=b.dataset.f; render(); });
    $$("[data-e]",appEl).forEach(b=>b.onclick=()=>go("term",{t:b.dataset.e}));
    $$("[data-lesson]",appEl).forEach(b=>b.onclick=()=>{ const [u,l]=b.dataset.lesson.split(":").map(Number); jumpToLesson(u,l); });
  },0);
  return html;
}

// ---------- Statement explorer ----------
function renderExplorer(){
  const B=DATA.brewline; const rows=B[explTab];
  const tabs=[["income","Income"],["balance","Balance sheet"],["cash","Cash flow"]];
  let html=`<div class="subhead"><button class="iconbtn" data-go="main" aria-label="Back">${I.back}</button><h2>Brewline statements</h2><span class="pill" style="background:var(--blue-soft);color:var(--blue-ink)">$000</span></div>
  <div class="seg" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${explTab===t[0]}" data-x="${t[0]}" class="${explTab===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
  <div class="screen" style="padding-bottom:30px"><div class="stmt"><div class="hdr"><span>${tabs.find(t=>t[0]===explTab)[1]}${explTab==="income"?" statement":explTab==="cash"?" statement":""}</span><span>${B.years[0]}</span><span>${B.years[1]}</span></div>`;
  let grp="";
  rows.forEach(r=>{ if(r.group&&r.group!==grp){ grp=r.group; html+=`<div class="grp">${esc(grp)}</div>`; }
    const open=openRow===r.k;
    html+=`<button class="srow2 ${r.kind} ${open?"open":""}" data-r="${r.k}" aria-expanded="${open}"><span class="lbl">${esc(r.label)}</span><span class="n ${r.v[0]<0?"neg":""}">${fmtStmt(r.v[0])}</span><span class="n y1 ${r.v[1]<0?"neg":""}">${fmtStmt(r.v[1])}</span></button>
    ${open?`<div class="expl"><div><b>What it is</b>${esc(r.what)}</div><div><b>How it is calculated</b>${esc(r.how)}</div><div><b>What it tells you</b>${esc(r.tells)}</div></div>`:""}`; });
  html+=`</div><p class="note">Tap any line for what it is, how it is calculated and what it tells you. ${explTab==="income"?"Tax at 25%. Interest is 10% on the opening loan.":explTab==="balance"?"Assets = liabilities + equity: 1,630 = 730 + 900.":"Net income 315, cash −35. Closing cash 150 matches the balance sheet."}</p>
  <p class="note">Brewline is fictional. Figures are illustrative and rounded.</p></div>`;
  setTimeout(()=>{ $$("[data-x]",appEl).forEach(b=>b.onclick=()=>{ explTab=b.dataset.x; openRow=null; render(); }); $$("[data-r]",appEl).forEach(b=>b.onclick=()=>{ openRow=openRow===b.dataset.r?null:b.dataset.r; render(); }); },0);
  return html;
}
function fmtStmt(v){ return v<0?`(${fmtN(-v)})`:v===0?"–":fmtN(v); }

// ---------- Practice ----------
function practiceHTML(){
  const nMist=S.mistakes.length; const anyDone=Object.keys(S.done).length>0||S.unlockAll;
  setTimeout(()=>{ const r=$("#revBtn",appEl); if(r) r.onclick=e=>{ e.stopPropagation(); startSession("review"); }; const q=$("#quickBtn",appEl); if(q) q.onclick=e=>{ e.stopPropagation(); startSession("quick"); }; },0);
  return `<p class="muted" style="margin:-4px 0 12px">No hearts at stake. Finish a session and win one back.</p>
  <div class="stack">
    <button class="bigcard" style="background:linear-gradient(135deg,#C4603F,#9E4A31)" id="revBtn" ${nMist?"":"disabled"}><span class="ic">${I.refresh}</span><span class="grow"><h3>Review my mistakes</h3><p>${nMist?`${nMist} question${nMist===1?"":"s"} you got wrong, back for a rematch.`:"Nothing to review yet. Impressive, or suspicious."}</p></span><span class="count">${nMist}</span></button>
    <button class="bigcard tier-personal" id="quickBtn"><span class="ic">${I.bolt}</span><span class="grow"><h3>Quick 5</h3><p>${anyDone?"Five random questions from lessons you have finished.":"Five questions from Unit 1 to warm up."}</p></span><span class="count">5</span></button>
  </div>
`;
}

// ---------- Profile ----------
function badgeList(){
  const st=streak();
  return [
    {id:"first",name:"First lesson",icon:I.star,on:Object.keys(S.done).length>0},
    {id:"streak7",name:"7-day streak",icon:I.flame,on:st>=7},
    {id:"analyst",name:"Made Analyst",icon:I.brief,on:S.xp>=250},
    {id:"bsboss",name:"Balance Sheet Boss",icon:I.list,on:isDone(5,4)},
    {id:"brew",name:"Brewline Expert",icon:I.book,on:unitLessonsDone(5)},
    {id:"bond",name:"Bond Builder",icon:I.coins,on:isDone(8,1)},
    {id:"option",name:"Option Ace",icon:I.target,on:isDone(9,3)},
    {id:"perfect",name:"Perfect lesson",icon:I.spark,on:(S.perfect||0)>0},
    {id:"wacc",name:"WACC Whisperer",icon:I.trend,on:isDone(10,3)},
    ...LIVE().map(c=>({id:"cert-"+c.id,name:`${c.short} certified`,icon:I.crown,on:!!(S.exams[c.id]&&S.exams[c.id].passed)}))
  ];
}
let versionTaps=0;
function renderProfile(){
  const lv=level(); const cur=LEVELS[lv], nxt=LEVELS[lv+1];
  const pct = nxt? Math.round(100*(S.xp-cur[1])/(nxt[1]-cur[1])) : 100;
  const st=streak(); const lessonsDoneN=Object.keys(S.done).filter(k=>!k.endsWith("-cp")).length;
  const days=[]; for(let i=27;i>=0;i--) days.push(addDays(todayStr(),-i));
  const [y,m,d]=todayStr().split("-").map(Number); const todayDow=(new Date(y,m-1,d).getDay()+6)%7; // Mon=0
  const firstDow=(todayDow-27%7+7)%7; const wds=["M","T","W","T","F","S","S"]; const rot=[...wds.slice(firstDow),...wds.slice(0,firstDow)];
  const badges=badgeList();
  setTimeout(()=>{
    $$("[data-theme-pick]",appEl).forEach(b=>b.onclick=()=>{ const v=b.dataset.themePick; S.dark = v==="dark"?true:v==="light"?false:null; save(); render(); });
    $$("[data-lmode]",appEl).forEach(b=>b.onclick=()=>{ S.lessonMode=b.dataset.lmode; save(); render(); });
    $$("[data-rate]",appEl).forEach(b=>b.onclick=()=>{ S.rate=+b.dataset.rate; save(); render(); });
    $$("[data-voice]",appEl).forEach(b=>b.onclick=()=>{ S.voice=b.dataset.voice; save(); render(); });
    $("#hapBtn",appEl).onclick=()=>{ S.haptics=S.haptics===false; save(); render(); haptic("medium"); };
    $("#goalBtn",appEl).onclick=()=>goalSheet();
    $("#remBtn",appEl).onclick=()=>reminderSheet();
    $("#resetBtn",appEl).onclick=()=>{ overlay(`<div class="modal">${mascot("sad",84)}<h3>Reset progress?</h3><p>XP, streak, hearts and completed lessons all go back to zero. The Dictionary stays.</p><div class="stack"><button class="btn ghost" data-close>Keep my progress</button><button class="btn red" id="resetYes">Reset everything</button></div></div>`,{centered:true}); $("#resetYes",appEl).onclick=()=>{ S=DEFAULT(); save(); onb={step:0,goal:null,daily:10,courses:["basic"]}; tab="daily"; courseOpen=null; scrollMemo={}; closeOverlay(); go("onboarding"); }; };
    $("#discBtn",appEl).onclick=()=>overlay(`<div class="modal">${mascot("thinking",84)}<h3>Education only</h3><p>Brokie teaches how finance works. It does not know your situation and never gives investment, tax or legal advice. Companies, people and figures in lessons are fictional. Nothing here is a recommendation to buy, sell or hold anything.</p><button class="btn" data-close>Understood</button></div>`,{centered:true});
    $("#verBtn",appEl).onclick=()=>{ if(!DEMO) return; versionTaps++; if(versionTaps>=5){ versionTaps=0; demoPanel(); } else if(versionTaps>=3) toast(`${5-versionTaps} more…`); };
    $("#shareLvl",appEl).onclick=()=>go("share",{kind:"level"});
  },0);
  return `<div class="screen pad">
    <div class="row" style="margin:10px 0 14px;gap:14px">${mascot(S.hearts===0?"sad":lv>=1?"celebrating":"happy",72)}<div class="grow"><div class="eyebrow">Career level</div><h1 style="font-size:28px">${cur[0]}</h1><div class="muted small">${nxt?`${nxt[1]-S.xp} XP to ${nxt[0]}`:"Top of the ladder. Someone call the board."}</div></div></div>
    <div class="card"><div class="row" style="justify-content:space-between"><span class="eyebrow">${S.xp} XP</span><span class="eyebrow">${nxt?nxt[1]+" XP":"MAX"}</span></div><div class="levelbar"><i style="width:${pct}%"></i></div>
      <div class="ladder">${LEVELS.map((l,i)=>`<div class="rung ${i<lv?"done":i===lv?"now":""}"><span class="dot"></span><span class="name">${l[0]}</span><span class="xp">${fmtN(l[1])} XP</span></div>`).join("")}</div>
      <button class="btn gold sm" id="shareLvl" style="margin-top:4px">${I.share}<span>Share my level</span></button></div>
    <div class="tiles" style="margin-top:12px;grid-template-columns:repeat(3,1fr)"><div class="tile"><div class="v" style="color:var(--flame)">${st}</div><div class="l">Day streak</div></div><div class="tile"><div class="v">${lessonsDoneN}</div><div class="l">Lessons done</div></div><div class="tile"><div class="v">${(S.enrolled||[]).length}<span class="muted" style="font-size:16px">/${LIVE().length}</span></div><div class="l">Courses enrolled</div></div></div>
    ${(()=>{ const certs=LIVE().filter(c=>S.exams[c.id]&&S.exams[c.id].passed); return `<div class="card" style="margin-top:12px"><div class="eyebrow">Certificates · ${certs.length}/${LIVE().length}</div>${certs.length?`<div class="stack" style="margin-top:10px">${certs.map(c=>`<div class="cert"><div class="cert-ic">${I.crown}</div><div class="grow"><b>${esc(c.title)}</b><div class="small muted">Best ${S.exams[c.id].best}% · ${new Date(S.exams[c.id].at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</div></div></div>`).join("")}</div>`:`<p class="small muted" style="margin-top:6px">Finish every lesson in a course to unlock its exam. Pass at ${EXAM.pass}% and the certificate lands here.</p>`}</div>`; })()}
    <div class="card" style="margin-top:12px"><div class="eyebrow">Last 4 weeks</div><div class="cal">${rot.map(w=>`<div class="wd">${w}</div>`).join("")}${days.map(dd=>`<div class="d ${S.activeDays.includes(dd)?"on":S.frozenDays.includes(dd)?"frz":""} ${dd===todayStr()?"today":""}" title="${dd}">${+dd.slice(8)}</div>`).join("")}</div></div>
    <div class="card" style="margin-top:12px"><div class="eyebrow">Badges · ${badges.filter(b=>b.on).length}/${badges.length}</div><div class="badges">${badges.map(b=>`<div class="badge ${b.on?"":"off"}" title="${b.name}"><span class="bi">${b.icon}</span><span>${b.name}</span></div>`).join("")}</div></div>
    <div class="card" style="margin-top:12px"><div class="eyebrow" style="margin-bottom:4px">Settings</div>
      <div class="setting"><span>Appearance</span><div class="seg mini" role="tablist">${[["sys","System",S.dark==null],["light","Light",S.dark===false],["dark","Dark",S.dark===true]].map(o=>`<button role="tab" aria-selected="${o[2]}" class="${o[2]?"on":""}" data-theme-pick="${o[0]}">${o[1]}</button>`).join("")}</div></div>
      <div class="setting"><span>Lessons</span><div class="seg mini" role="tablist">${[["watch","Watch",S.lessonMode!=="read"],["read","Read",S.lessonMode==="read"]].map(o=>`<button role="tab" aria-selected="${o[2]}" class="${o[2]?"on":""}" data-lmode="${o[0]}">${o[1]}</button>`).join("")}</div></div>
      <div class="setting"><span>Voice speed</span><div class="seg mini" role="tablist">${[0.75,0.85,1,1.25].map(r=>`<button role="tab" aria-selected="${(S.rate||1)===r}" class="${(S.rate||1)===r?"on":""}" data-rate="${r}">${r}×</button>`).join("")}</div></div>
      <button class="setting" id="hapBtn"><span>Haptics</span><span class="switch ${S.haptics!==false?"on":""}" aria-hidden="true"></span></button>
      <button class="setting" id="goalBtn"><span>Daily goal</span><span class="muted">${S.daily} min · ${dailyGoal()} lesson${dailyGoal()===1?"":"s"} ${I.chev}</span></button>
      <button class="setting" id="remBtn"><span>Daily reminder</span><span class="muted">${S.reminder.on?S.reminder.time:"Off"} ${I.chev}</span></button>
      <div class="setting"><span>Streak freezes</span><span class="muted">${S.freezes||0} · earn one per exam passed</span></div>
      <a class="setting" href="https://www.amirpousti.com/brokie/support" target="_blank" rel="noopener"><span>Support</span><span class="muted">${I.chev}</span></a>
      <a class="setting" href="https://www.amirpousti.com/brokie/privacy-policy" target="_blank" rel="noopener"><span>Privacy policy</span><span class="muted">${I.chev}</span></a>
      <div class="setting"><span class="muted small">Progress is saved on this phone.</span></div>
      <button class="setting" id="discBtn"><span>Disclaimer</span>${I.info}</button>
      <button class="setting" id="resetBtn" style="color:var(--red)"><span>Reset progress</span>${I.refresh}</button>
      <button class="setting" id="verBtn"><span class="muted">Brokie</span><span class="kbd">Version ${VERSION}</span></button>
    </div>
    <div class="disclaimer" style="margin-top:14px">Brokie is for education only. Not financial advice.</div></div>`;
}
function goalSheet(){
  const opts=[[5,"Casual","One lesson a day"],[10,"Regular","Two lessons a day"],[15,"Serious","Three lessons a day"]];
  const o=overlay(`<div class="sheet"><div class="grab"></div><h3 style="font-size:20px;margin-bottom:10px">Daily goal</h3><div class="stack">${opts.map(d=>`<button class="choice ${S.daily===d[0]?"sel":""}" data-goal-pick="${d[0]}"><span class="ic" style="font-family:var(--font-head);font-weight:700">${d[0]}</span><span>${d[1]}<span class="sub">${d[0]} minutes · ${d[2]}</span></span></button>`).join("")}</div></div>`);
  $$("[data-goal-pick]",o).forEach(b=>b.onclick=()=>{ S.daily=+b.dataset.goalPick; save(); closeOverlay(); render(); toast(`Daily goal: ${S.daily} minutes`); });
}
function applyReminder(){ try{ if(window.BrokieNative&&BrokieNative.scheduleReminder) BrokieNative.scheduleReminder(S.reminder.on?S.reminder.time:null); }catch(e){} }
function reminderSheet(){
  const o=overlay(`<div class="sheet"><div class="grab"></div><h3 style="font-size:20px;margin-bottom:4px">Daily reminder</h3><p class="muted small" style="margin-bottom:14px">One nudge a day at the time you choose. Delivered by the phone once Brokie is installed from the App Store.</p>
    <button class="setting" id="remSw"><span>Remind me</span><span class="switch ${S.reminder.on?"on":""}" aria-hidden="true"></span></button>
    <label class="setting" for="remTime"><span>Time</span><input id="remTime" type="time" value="${S.reminder.time}" style="font:inherit;font-weight:700;border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--surface);color:var(--fg)"></label>
    <button class="btn" data-close style="margin-top:14px">Done</button></div>`,{onClose:()=>{ applyReminder(); render(); }});
  $("#remSw",o).onclick=()=>{ S.reminder.on=!S.reminder.on; save(); $("#remSw .switch",o).classList.toggle("on",S.reminder.on); };
  $("#remTime",o).onchange=e=>{ S.reminder.time=e.target.value||"19:00"; save(); };
}
function demoPanel(){
  const o=overlay(`<div class="sheet"><div class="grab"></div><div class="row" style="justify-content:space-between"><h3 style="font-size:20px">Demo panel</h3><span class="pill">hidden</span></div><p class="muted small" style="margin:4px 0 14px">Investor mode. Jump to any screen without earning it.</p>
    <button class="btn" id="dAll" style="margin-bottom:10px">${I.spark}<span>Apply investor demo state</span></button>
    <div class="demo-grid">
      <button class="btn ghost sm" id="dUnlock" style="width:100%">Unlock all lessons</button>
      <button class="btn ghost sm" id="dHearts" style="width:100%">Refill hearts</button>
      <button class="btn ghost sm" id="dStreak" style="width:100%">Streak → 12 days</button>
      <button class="btn ghost sm" id="dXp" style="width:100%">XP → 340 (Analyst)</button>
      <button class="btn ghost sm" id="dDone" style="width:100%">Finish Basics + Corp Fin</button>
      <button class="btn ghost sm" id="dMist" style="width:100%">Seed 6 mistakes</button>
      <button class="btn ghost sm" id="dZero" style="width:100%">Hearts → 0</button>
      <button class="btn ghost sm" id="dEnrol" style="width:100%">Add all courses to Daily</button>
      <button class="btn ghost sm" id="dExam" style="width:100%">Pass Basics + Corp Fin exams</button>
      <button class="btn ghost sm" id="dClear" style="width:100%">Clear demo flags</button>
    </div><button class="btn ghost" data-close style="margin-top:14px">Done</button></div>`);
  const setStreak=()=>{ S.activeDays=[]; for(let i=0;i<12;i++) S.activeDays.push(addDays(todayStr(),-i)); };
  const fin=()=>{ save(); closeOverlay(); render(); toast("Demo state applied"); };
  $("#dAll",o).onclick=()=>{ S.unlockAll=true; S.hearts=MAX_HEARTS; S.heartLostAt=null; setStreak(); S.xp=340; S.enrolled=LIVE().map(c=>c.id); fin(); };
  $("#dEnrol",o).onclick=()=>{ S.enrolled=LIVE().map(c=>c.id); fin(); };
  $("#dExam",o).onclick=()=>{ S.exams.basic={best:85,passed:true,last:85,attempts:1,at:Date.now()}; S.exams.corporate={best:75,passed:true,last:75,attempts:2,at:Date.now()}; fin(); };
  $("#dUnlock",o).onclick=()=>{ S.unlockAll=true; fin(); };
  $("#dHearts",o).onclick=()=>{ S.hearts=MAX_HEARTS; S.heartLostAt=null; fin(); };
  $("#dStreak",o).onclick=()=>{ setStreak(); fin(); };
  $("#dXp",o).onclick=()=>{ S.xp=340; fin(); };
  $("#dDone",o).onclick=()=>{ DATA.units.filter(u=>u.n<=6).forEach(u=>{ u.lessons.forEach((_,i)=>S.done[lkey(u.n,i+1)]={acc:100,at:Date.now()}); S.done[lkey(u.n,"cp")]={acc:100,at:Date.now()}; }); fin(); };
  $("#dMist",o).onclick=()=>{ S.mistakes=[{u:1,l:3,qi:1},{u:5,l:2,qi:0},{u:5,l:7,qi:2},{u:8,l:2,qi:3},{u:9,l:3,qi:0},{u:10,l:3,qi:4}]; fin(); };
  $("#dZero",o).onclick=()=>{ S.hearts=0; S.heartLostAt=Date.now(); fin(); };
  $("#dClear",o).onclick=()=>{ S.unlockAll=false; fin(); };
}

// ---------- Premium ----------
let plan="year";
function renderPremium(){
  setTimeout(()=>{ $$("[data-plan]",appEl).forEach(b=>b.onclick=()=>{ plan=b.dataset.plan; render(); }); $("#buyBtn",appEl).onclick=()=>toast("Prototype: no payment taken"); },0);
  const feats=[[I.heart,"Unlimited hearts","Make mistakes without the clock."],[I.snow,"Streak freezes","Miss a day, keep your streak. Two a month."],[I.lock,"Unlock any course","Skip straight to private equity or derivatives."],[I.refresh,"Mistake deep dives","A fresh explainer for every question you miss."]];
  return `<div class="subhead"><button class="iconbtn" data-go="main" aria-label="Back">${I.back}</button><h2>Premium</h2></div><div class="screen pad" style="padding-top:4px">
    <div class="prem-hero">${mascot("celebrating",88)}<div class="eyebrow" style="color:var(--gold)">Brokie Premium</div><h2>Learn like you mean it.</h2><p style="opacity:.85;font-size:14px">Everything in Brokie, with the training wheels off.</p></div>
    <div class="card" style="margin-top:12px">${feats.map(f=>`<div class="feat"><span class="ic">${f[0]}</span><span><b>${f[1]}</b><span>${f[2]}</span></span></div>`).join("")}</div>
    <div class="plans" style="margin-top:12px">
      <button class="plan ${plan==="month"?"sel":""}" data-plan="month"><div class="eyebrow">Monthly</div><div class="pr">$4.99</div><div class="per">per month</div></button>
      <button class="plan ${plan==="year"?"sel":""}" data-plan="year"><span class="save">SAVE 50%</span><div class="eyebrow">Yearly</div><div class="pr">$29.99</div><div class="per">per year · $2.50 a month</div></button>
    </div>
    <button class="btn gold" id="buyBtn" style="margin-top:14px">${I.crown}<span>Prototype: no payment taken</span></button>
    <p class="disclaimer" style="margin-top:10px">Mock screen. Prices are placeholders for the pitch.</p></div>`;
}

// ---------- Share card ----------
function shareCopy(){
  const lv=LEVELS[level()][0], st=streak();
  if(view.kind==="exam") return {h1:`${view.title||"Course"} certified`, h2:`Passed the Brokie exam with ${view.pct}%`};
  if(view.kind==="level") return {h1:`I just made ${lv}`, h2:"on the Brokie career ladder"};
  if(view.kind==="streak") return {h1:`${st}-day streak`, h2:"and counting"};
  return {h1:"Lesson done", h2:view.title||"Another three minutes well spent"};
}
function renderShare(){
  setTimeout(()=>{ $("#dlBtn",appEl).onclick=downloadShare; },0);
  const {h1}=shareCopy();
  return `<div class="subhead"><button class="iconbtn" id="shareBack" data-go="main" aria-label="Back">${I.back}</button><h2>Share card</h2></div><div class="screen"><div class="sharewrap"><canvas id="shareCanvas" width="1080" height="1920" aria-label="Share card: ${esc(h1)}"></canvas>
    <button class="btn" id="dlBtn">${I.dl}<span>Download as PNG</span></button><div id="shareNote" class="muted small center" style="max-width:300px">Story size, 1080 × 1920. If the download does not start here, press and hold the image to save it.</div></div></div>`;
}
function roundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
const pigImg={};
function drawPig(ctx,cx,cy,r,mood){
  let img=pigImg[mood];
  if(!img){ img=new Image(); pigImg[mood]=img; img.onload=()=>{ if(view.name==="share") drawShareCanvas(); }; img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(mascot(mood,512)); }
  if(img.complete && img.naturalWidth){ ctx.drawImage(img,cx-r,cy-r,2*r,2*r); }
}
function drawShareCanvas(){
  const c=$("#shareCanvas",appEl); if(!c) return; const ctx=c.getContext("2d"); const W=1080,H=1920;
  const {h1,h2}=shareCopy(); const st=streak(), lv=LEVELS[level()][0];
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,"#3B8860"); g.addColorStop(1,"#18543D"); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(255,255,255,.07)"; ctx.beginPath(); ctx.arc(W*0.9,H*0.12,420,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(W*0.1,H*0.88,360,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#F8F9F3"; ctx.textAlign="center"; ctx.font="800 96px Outfit, 'DM Sans', sans-serif"; ctx.fillText("brokie",W/2,230); ctx.fillStyle="#ED896E"; const bw=ctx.measureText("brokie").width; ctx.fillText(".",W/2+bw/2+14,230);
  drawPig(ctx,W/2,650,290,view.kind==="lesson"?"happy":"celebrating");
  ctx.fillStyle="#fff"; ctx.font="700 88px Outfit, 'DM Sans', sans-serif"; wrapText(ctx,h1,W/2,1040,920,98);
  ctx.fillStyle="rgba(255,255,255,.85)"; ctx.font="500 46px 'DM Sans', sans-serif"; wrapText(ctx,h2,W/2,1150,880,56);
  // stat pills
  const pills=[[`🔥 ${st}-day streak`],[`⚡ ${fmtN(S.xp)} XP`],[`${lv}`]];
  ctx.font="700 40px Outfit, 'DM Sans', sans-serif"; let widths=pills.map(p=>ctx.measureText(p[0]).width+80); let total=widths.reduce((a,b)=>a+b,0)+40; let x=(W-total)/2;
  pills.forEach((p,i)=>{ ctx.fillStyle="rgba(255,255,255,.16)"; roundRect(ctx,x,1300,widths[i],96,48); ctx.fill(); ctx.fillStyle="#fff"; ctx.fillText(p[0],x+widths[i]/2,1362); x+=widths[i]+20; });
  ctx.fillStyle="rgba(255,255,255,.9)"; ctx.font="500 44px 'DM Sans', sans-serif"; ctx.fillText("Learning finance, three minutes a day.",W/2,1640);
  ctx.fillStyle="rgba(255,255,255,.6)"; ctx.font="500 34px 'DM Sans', sans-serif"; ctx.fillText("brokie · education only, not financial advice",W/2,1790);
}
function wrapText(ctx,text,x,y,maxW,lh){ const words=text.split(" "); let line="", lines=[]; words.forEach(w=>{ const t=line?line+" "+w:w; if(ctx.measureText(t).width>maxW&&line){ lines.push(line); line=w; } else line=t; }); lines.push(line); lines.forEach((l,i)=>ctx.fillText(l,x,y+i*lh)); }
async function downloadShare(){
  const c=$("#shareCanvas",appEl); let url; try{ url=c.toDataURL("image/png"); }catch(e){ toast("Could not render the image"); return; }
  const name=`brokie-${view.kind||"share"}.png`;
  const showImg=(note)=>{ const wrap=$(".sharewrap",appEl); if(wrap && !$("#shareImg",appEl)){ const img=document.createElement("img"); img.id="shareImg"; img.src=url; img.alt="Your Brokie share card"; wrap.insertBefore(img,$("#dlBtn",appEl)); c.hidden=true; } const n=$("#shareNote",appEl); if(n) n.textContent=note; };
  if(window.BrokieNative && BrokieNative.shareImage){ try{ await BrokieNative.shareImage(url,name); showImg("Shared. Press and hold the image to save it."); }catch(e){ showImg("Press and hold the image above to save it."); } return; }
  let dl=null; try{ dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null; }catch(e){ dl=null; }
  if(dl){
    try{ const blob=await new Promise(res=>c.toBlob(res,"image/png")); await dl.save({filename:name,data:blob}); toast("Saved"); showImg("Saved. Press and hold the image above to share it straight from here."); }
    catch(e){ if(e&&e.code==="declined") toast("Download cancelled"); else showImg("Downloads are unavailable in this view. Press and hold (or right-click) the image above to save it."); }
    return;
  }
  const a=document.createElement("a"); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  showImg("Saved to your downloads if your browser allows it. Otherwise press and hold (or right-click) the image above to save it.");
  toast("PNG ready");
}

// ---------- Confetti ----------
function confetti(){
  const cv=document.createElement("canvas"); cv.className="confetti"; appEl.appendChild(cv); const r={width:appEl.clientWidth,height:appEl.clientHeight}; cv.width=r.width*2; cv.height=r.height*2; const ctx=cv.getContext("2d"); ctx.scale(2,2);
  const cols=["#3B8860","#18543D","#F0CE79","#ED896E","#C4B0E7","#fff"]; const ps=[]; for(let i=0;i<120;i++) ps.push({x:r.width/2+(Math.random()-.5)*60,y:r.height*0.4,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,g:0.35,s:4+Math.random()*6,c:cols[i%cols.length],rot:Math.random()*6,vr:(Math.random()-.5)*.3,a:1});
  const t0=performance.now(); const step=now=>{ const t=(now-t0)/1000; ctx.clearRect(0,0,r.width,r.height); ps.forEach(p=>{ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.vx*=.99; p.rot+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.globalAlpha=Math.max(0,1-t/2.2); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*0.6); ctx.restore(); }); if(t<2.3) requestAnimationFrame(step); else cv.remove(); }; requestAnimationFrame(step);
}

// ===== Brokie stories: Basic Finance, Module 1 =====
// Each lesson is a short story of scenes. A scene has one animated visual (viz + p) and a few steps.
// A step is one line: shown as text in Read mode, spoken in Watch mode ("say" overrides the spoken wording).
// "v" is the stage of the visual that the step reveals (defaults to the step's position).
// "hold" marks a drag-to-explore step: in Watch mode the narration waits there until the learner taps Continue.
// Amounts are written in dollars; the currency setting swaps the symbol on screen and picks the matching narration.
// Terms in {curly braces} link to the Dictionary, as in the quiz cards.
// Helpers the stories use for numbers and chart points (defined before STORIES because some run as the stories load).
const usd=n=>(n<0?"−":"")+"$"+fmtN(Math.abs(Math.round(n)));
const sim=(n,f,x0)=>{ const o=[[0,x0]]; let x=x0; for(let i=1;i<=n;i++){ x=f(x); o.push([i,x]); } return o; };
const curve=(f,a,b,n)=>Array.from({length:(n||24)+1},(_,i)=>{ const x=a+(b-a)*i/(n||24); return [x,f(x)]; });
const kd=n=>(n<0?"−":"")+"$"+fmtN(Math.abs(Math.round(n)))+"k";
const STORIES = {
"1-1": { scenes:[
  { h:"Before money, people swapped", viz:"swap", p:{ a:{e:"🎸",l:"Guitar lessons"}, b:{e:"🔧",l:"Plumbing"}, x:"No deal" }, steps:[
    { t:"Before money, people had to {barter}: swap one thing directly for another." },
    { t:"Jamal teaches guitar and needs a plumber. So he offers lessons in return for pipe work." },
    { t:"But what if the plumber doesn't want guitar lessons? No deal. Barter only works when both sides want what the other has." } ]},
  { h:"Money does three jobs", viz:"trio", p:{ hero:{e:"🪙",t:"Money",s:"Anything a society agrees to use"}, dw:[0.3,1.3,2.7], items:[{e:"🤝",t:"Pay",s:"Medium of exchange"},{e:"🏷️",t:"Compare",s:"Unit of account"},{e:"🐷",t:"Save",s:"Store of value"}] }, steps:[
    { t:"{Money} fixes that. It is anything a society agrees to use for three jobs.", v:1 },
    { t:"It lets us pay, it lets us compare prices, and it lets us save for later.", v:2 } ]},
  { h:"Job 1 · Medium of exchange", viz:"pay", p:{ a:{e:"🧍",l:"Buyer"}, b:{e:"🚲",l:"Maya's bike"}, amt:"$200", tag:"No swap needed" }, steps:[
    { t:"Job one: a {medium of exchange}. You hand it over, and you get the thing." },
    { t:"Maya sells her bike for $200. The buyer didn't need to own anything Maya wanted. Just money." } ]},
  { h:"Job 2 · Unit of account", viz:"tags", p:{ items:[{e:"📱",l:"Phone A",v:"$400"},{e:"📱",l:"Phone B",v:"$450"}], pick:0, note:"$50 less" }, steps:[
    { t:"Job two: a {unit of account}. Every price is quoted in the same yardstick." },
    { t:"One phone is $400, another is $450. You can compare them in a second." } ]},
  { h:"Job 3 · Store of value", viz:"jar", p:{ amt:"$150", later:"Next month", still:"Still buys about $150" }, steps:[
    { t:"Job three: a {store of value}. Money keeps its worth until you need it." },
    { t:"Maya keeps $150 for next month. It will still buy about $150 of shopping. More or less: prices can creep up, and that is the next lesson." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Exchange: pay for things","Account: compare prices","Store: keep value for later"], end:"Next: five quick questions" }, steps:[
    { t:"So money is a tool with three jobs: exchange, account and store.", v:3 },
    { t:"Without it, we are back to swapping guitar lessons for plumbing. Now let's test it.", v:4 } ]}
]},

"1-2": { scenes:[
  { h:"Prices drift up", viz:"count", p:{ e:"🧺", label:"The same basket of shopping", from:100, to:105, unit:"$", badge:"+5%", a:"Last year", b:"This year" }, steps:[
    { t:"{Inflation} is the general rise in prices over time." },
    { t:"At 5% inflation, a $100 shop costs $105 a year later. Same basket, bigger bill.", say:"At 5 percent inflation, a 100 dollar shop costs 105 dollars a year later. Same basket, bigger bill." } ]},
  { h:"Your money buys less", viz:"grid", p:{ note:"$100", n:20, lose:1, e:"🛍️", cap:"What $100 buys", after:"About 5% less" }, steps:[
    { t:"{Purchasing power} is what your money can actually buy." },
    { t:"Your $100 note hasn't changed. But it now buys about 5% less than it did.", say:"Your 100 dollar note hasn't changed. But it now buys about 5 percent less than it did." } ]},
  { h:"Your turn: let the years run", viz:"playInfl", p:{ amount:100, rate:5, years:10 }, steps:[
    { t:"Your turn. Drag the sliders and watch what $100 can buy shrink as prices keep rising.", hold:true } ]},
  { h:"How it is measured", viz:"basket", p:{ items:[{e:"🍞",l:"Food"},{e:"🏠",l:"Rent"},{e:"⛽",l:"Fuel"},{e:"👕",l:"Clothes"}], a:{l:"Last year",v:"$250"}, b:{l:"This year",v:"$260"}, res:"Inflation: 4%" }, steps:[
    { t:"To measure inflation, statisticians price a typical basket of goods: food, rent, fuel, clothes." },
    { t:"Then they compare the cost of that same basket with a year earlier. $250 to $260 is inflation of 4%." } ]},
  { h:"Priya's weekly shop", viz:"cover", p:{ from:80, to:88, unit:"$", badge:"+10%", have:"$80", pct:91, cap:"Her $80 covers 91% of it" }, steps:[
    { t:"Priya's weekly shop costs $80. At 10% inflation, the same basket costs $88 a year later." },
    { t:"Her $80 now covers only about 91% of it. That is 80 divided by 88." } ]},
  { h:"Three words people mix up", viz:"trio", p:{ rows:true, dw:[0.2,2.4,0.2], items:[{e:"📈",t:"Inflation",s:"Prices are rising"},{e:"↗️",t:"Disinflation",s:"Still rising, but more slowly"},{e:"📉",t:"Deflation",s:"Prices are falling"}] }, steps:[
    { t:"Inflation: prices are rising. Disinflation: still rising, just more slowly.", v:2 },
    { t:"{Deflation}: prices are actually falling.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Inflation pushes prices up","Each dollar buys a little less","Pay has to keep pace to stand still"] }, steps:[
    { t:"Inflation pushes prices up, so each dollar buys a little less.", v:2 },
    { t:"If your pay rises as fast as prices, you stand still. If it doesn't, you fall behind.", v:3 } ]}
]},

"1-3": { scenes:[
  { h:"Interest is the price of money", viz:"pay", p:{ a:{e:"🏦",l:"Lender"}, b:{e:"🧍",l:"Borrower"}, amt:"$1,000", back:"+ interest", tag:"$1,000 is the principal" }, steps:[
    { t:"{Interest} is the price of money: what a borrower pays a lender." },
    { t:"The amount you start with is called the {principal}." } ]},
  { h:"Simple interest", viz:"bars", p:{ max:1300, unit:"$", bars:[
      {l:"Start", segs:[{v:1000,s:1}]},
      {l:"Year 1", segs:[{v:1000,s:2},{v:100,s:2,k:"int"}]},
      {l:"Year 2", segs:[{v:1000,s:2},{v:100,s:2,k:"int"},{v:100,s:2,k:"int"}]} ], cap:"$100 every year" }, steps:[
    { t:"{Simple interest} is paid only on the principal. So it is the same amount every year." },
    { t:"$1,000 at 10% earns $100 a year. After two years you have $1,200." } ]},
  { h:"Compound interest", viz:"bars", p:{ max:1300, unit:"$", bars:[
      {l:"Start", segs:[{v:1000,s:1}]},
      {l:"Year 1", segs:[{v:1000,s:2},{v:100,s:2,k:"int"}]},
      {l:"Year 2", segs:[{v:1000,s:2},{v:100,s:2,k:"int"},{v:100,s:2,k:"int"},{v:10,s:2,k:"gold"}]} ], cap:"$100, then $110" }, steps:[
    { t:"{Compound interest} is paid on the principal plus the interest already earned." },
    { t:"Year one: $1,100. In year two you earn 10% of $1,100, which is $110. Total: $1,210." } ]},
  { h:"Interest on interest", viz:"bars", p:{ max:1300, unit:"$", zoom:true, bars:[
      {l:"Simple", segs:[{v:1000,s:0},{v:100,s:0,k:"int"},{v:100,s:0,k:"int"}]},
      {l:"Compound", segs:[{v:1000,s:0},{v:100,s:0,k:"int"},{v:100,s:0,k:"int"},{v:10,s:1,k:"gold",pulse:true}]} ], cap:"Same rate, two years", callout:"+$10 interest on interest", note:"30 years later it is worth thousands" }, steps:[
    { t:"That extra $10 is interest on interest." },
    { t:"It looks small. Give it time.", v:2 } ]},
  { h:"The snowball", viz:"race", p:{ unit:"$", max:17449, rows:[{l:"Simple interest",v:4000,s:1},{l:"Compound interest",v:17449,s:2,k:"gold"}], cap:"$1,000 at 10% for 30 years" }, steps:[
    { t:"After 30 years, simple interest turns $1,000 into $4,000." },
    { t:"Compound interest turns it into more than $17,000. Same rate. The only difference is time." } ]},
  { h:"Your turn: grow the snowball", viz:"playGrow", p:{ principal:1000, rate:10, years:5 }, steps:[
    { t:"Your turn. Drag the years and the rate, and watch compound interest pull away from simple interest.", hold:true } ]},
  { h:"The formula", viz:"formula", p:{ f:"Future value = Principal × (1 + rate) ^ years", sub:["$1,000","×","1.1","×","1.1","=","$1,210"] }, steps:[
    { t:"Future value = principal × (1 + rate), to the power of the number of years.", say:"Future value equals principal, times one plus the rate, to the power of the number of years." },
    { t:"For our $1,000 over two years: 1,000 × 1.1 × 1.1. That is $1,210.", say:"For our 1,000 dollars over two years: 1,000 times one point one, times one point one. That is 1,210 dollars." } ]}
]},

"1-4": { scenes:[
  { h:"Now or later?", viz:"choice", p:{ a:{t:"$1,000",s:"Today"}, b:{t:"$1,000",s:"In a year"}, pick:0 }, steps:[
    { t:"Would you rather have $1,000 today, or $1,000 in a year?" },
    { t:"Take it today. The {time value of money} says money now is worth more than the same amount later." } ]},
  { h:"Why now wins", viz:"trio", p:{ rows:true, items:[{e:"🌱",t:"It can grow",s:"Money today can earn interest"},{e:"🎲",t:"Waiting is risky",s:"A promise for later may not be kept"}] }, steps:[
    { t:"Reason one: money today can be put to work and earn interest." },
    { t:"Reason two: waiting carries risk. A promise for later might not be kept." } ]},
  { h:"Future value", viz:"timeline", p:{ a:{t:"$1,000",s:"Today"}, b:{t:"$1,050",s:"In 1 year"}, op:"× 1.05", dir:"fwd", cap:"at 5% a year" }, steps:[
    { t:"{Future value} asks: what does today's money become?" },
    { t:"$1,000 today at 5% becomes $1,050 in a year. You multiply by 1.05." } ]},
  { h:"Present value", viz:"timeline", p:{ a:{t:"$1,000",s:"Today"}, b:{t:"$1,050",s:"In 1 year"}, op:"÷ 1.05", dir:"back", cap:"at 5% a year" }, steps:[
    { t:"{Present value} asks the reverse: what is tomorrow's money worth today?" },
    { t:"$1,050 in a year is worth $1,000 today at 5%. You divide by 1.05." } ]},
  { h:"Rates change the answer", viz:"race", p:{ unit:"$", max:1050, base:800, rows:[{l:"Worth today at 5%",v:1000,s:1},{l:"Worth today at 10%",v:955,s:2,k:"coral"}], cap:"$1,050 arriving in one year" }, steps:[
    { t:"The higher the interest rate, the less a future sum is worth today." },
    { t:"At 5%, $1,050 next year is worth $1,000 now. At 10%, it is worth about $955." } ]},
  { h:"Your turn: bring it back to today", viz:"playPV", p:{ fv:1000, rate:5, years:5 }, steps:[
    { t:"Your turn. $1,000 is coming in the future. Change the wait and the interest rate to see what it is worth today.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Money now beats money later","Forward: future value","Back: present value"], end:"The idea behind every valuation" }, steps:[
    { t:"Same two numbers, two directions. Forward is future value. Back is present value.", v:3 },
    { t:"Every valuation in finance rests on this one idea.", v:4 } ]}
]},

"1-5": { scenes:[
  { h:"The headline number", viz:"count", p:{ e:"💰", label:"Your savings balance", from:10000, to:10500, unit:"$", badge:"+5%", a:"Start of year", b:"End of year", tag:"Nominal return: 5%" }, steps:[
    { t:"Your savings account says: up 5% this year.", v:2 },
    { t:"That is your {nominal return}. The growth on paper.", v:3 } ]},
  { h:"But prices moved too", viz:"count", p:{ e:"🛒", label:"The same shopping", from:10000, to:10300, unit:"$", badge:"+3%", a:"Start of year", b:"End of year", k:"coral", tag:"Inflation: 3%" }, steps:[
    { t:"Over the same year, prices rose 3%.", v:2 },
    { t:"Shopping that cost $10,000 now costs $10,300.", v:3 } ]},
  { h:"Real return", viz:"split", p:{ total:{l:"Nominal return",v:5}, eat:{l:"Inflation",v:3}, left:{l:"Real return",v:2} }, steps:[
    { t:"Your {real return} is the growth in what your money can actually buy, after {inflation}.", v:2 },
    { t:"The shortcut: real return ≈ nominal return − inflation. 5 − 3 is about 2%.", say:"The shortcut: real return is roughly nominal return, minus inflation. Five minus three is about two percent.", v:3 } ]},
  { h:"Your turn: beat inflation", viz:"playReal", p:{ ret:5, inf:3 }, steps:[
    { t:"Your turn. Set a return and an inflation rate, and find where the real return drops below zero.", hold:true } ]},
  { h:"Sam's year", viz:"rows", p:{ rows:[{l:"Sam's savings now",v:"$10,500",s:1},{l:"Same shopping now costs",v:"$10,300",s:1,k:"coral"},{l:"Better off by",v:"$200",s:2,k:"gold",big:true}] }, steps:[
    { t:"Sam's $10,000 became $10,500. But the same shopping now costs $10,300." },
    { t:"So he is better off by about $200 in today's money. That is his real gain." } ]},
  { h:"When the balance lies", viz:"split", p:{ total:{l:"Nominal return",v:5}, eat:{l:"Inflation",v:7}, left:{l:"Real return",v:-2}, notes:[{t:"Balance: up",k:"green"},{t:"Buying power: down",k:"coral"}] }, steps:[
    { t:"Now flip it. A 5% return with 7% inflation is a loss of about 2% in real terms.", v:3 },
    { t:"The balance went up. What it can buy went down.", v:4 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Nominal: the headline number","Real: what you can actually buy","Real ≈ nominal − inflation"] }, steps:[
    { t:"Nominal is the headline. Real is what you keep.", v:2 },
    { t:"Always ask: did it beat inflation?", v:3 } ]}
]},

// ===== Basic Finance, Modules 2 to 4 =====
"2-1": { scenes:[
  { h:"Two numbers, one payslip", viz:"choice", p:{ a:{s:"Before anything comes off",t:"Gross"}, b:{s:"What lands in your account",t:"Net"}, pick:1 }, steps:[
    { t:"{Gross income} is your pay before anything is taken off." },
    { t:"{Take-home pay}, also called net income, is what actually lands in your account." } ]},
  { h:"What comes off", viz:"trio", p:{ items:[{e:"🏛️",t:"Income tax",s:"To the government"},{e:"🛡️",t:"Social security",s:"To the government"},{e:"👵",t:"Pension",s:"Yours, for later"}] }, steps:[
    { t:"Three things usually come off first: {income tax}, {social security contributions} and pension contributions.", v:3 },
    { t:"Tax and social security go to the government. The pension is still yours, just locked away for later.", v:3 } ]},
  { h:"Tom's year", viz:"rows", p:{ rows:[{l:"Gross income",v:"$30,000",s:1},{l:"Income tax",v:"−$3,500",s:2,k:"coral"},{l:"Social security",v:"−$1,500",s:2,k:"coral"},{l:"Pension",v:"−$1,500",s:2,k:"coral"},{l:"Net income",v:"$23,500",s:3,k:"gold"}] }, steps:[
    { t:"Tom earns $30,000 a year gross." },
    { t:"Off come $3,500 of income tax, $1,500 of social security and $1,500 into his pension." },
    { t:"That leaves $23,500 net. About $1,958 a month." } ]},
  { h:"Your turn: gross to net", viz:"play", p:{ sl:[{id:"slG",l:"Gross pay a month",min:1000,max:10000,val:3000,step:100,pre:"$"},{id:"slD",l:"Taken off",min:0,max:50,val:25,suf:"%"}],
      out:v=>[{l:"Gross",v:usd(v.slG)},{l:"Taken off",v:usd(v.slG*v.slD/100),k:"coral"},{l:"Net",v:usd(v.slG*(1-v.slD/100)),k:"green"}], bar:v=>100-v.slD }, steps:[
    { t:"Your turn. Drag the sliders and see how much of a pay packet actually arrives.", hold:true } ]},
  { h:"Budget from net", viz:"formula", p:{ f:"Net income = Gross income − Deductions", sub:["$3,000","−","$750","=","$2,250"] }, steps:[
    { t:"Net income is gross income minus deductions." },
    { t:"So $3,000 a month gross, with $750 taken off, is $2,250 to live on. That is the number to plan with." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Gross: before deductions","Net: what lands in your account","Always budget from net"] }, steps:[
    { t:"Gross is the headline. Net is the money you can actually spend.", v:2 },
    { t:"So a budget always starts from net.", v:3 } ]}
]},

"2-2": { scenes:[
  { h:"A plan for your pay", viz:"flow", p:{ nodes:[{e:"💵",t:"Money in",d:"Your net income"},{e:"🏠",t:"Must go out",d:"Rent, bills, food"},{e:"🎬",t:"Choose to spend",d:"Fun and treats"},{e:"🐷",t:"Keep",d:"Saving and debt",k:"green"}] }, steps:[
    { t:"A {budget} is a plan for your net income, made before the money arrives.", v:1 },
    { t:"It covers what must go out, what you choose to spend, and what you keep.", v:4 } ]},
  { h:"The 50/30/20 split", viz:"mix", p:{ t:"Your net income", segs:[{l:"Needs",v:50},{l:"Wants",v:30},{l:"Saving and debt",v:20}], note:"A guide, not a law", ns:2 }, steps:[
    { t:"A popular starting point is {50/30/20}.", say:"A popular starting point is called 50, 30, 20." },
    { t:"About half on needs, 30% on wants, and 20% on saving and paying down debt." } ]},
  { h:"On $2,000 a month", viz:"race", p:{ max:1000, unit:"$", rows:[{l:"Needs · 50%",v:1000,s:1},{l:"Wants · 30%",v:600,s:2,k:"gold"},{l:"Saving and debt · 20%",v:400,s:3}] }, steps:[
    { t:"Say your net income is $2,000 a month. Needs get $1,000." },
    { t:"Wants get $600." },
    { t:"And $400 goes to saving and paying down debt." } ]},
  { h:"Your turn: split your pay", viz:"play", p:{ sl:[{id:"slN",l:"Net income a month",min:1000,max:8000,val:2500,step:100,pre:"$"}],
      out:v=>[{l:"Needs",v:usd(v.slN*.5)},{l:"Wants",v:usd(v.slN*.3),k:"gold"},{l:"Saving",v:usd(v.slN*.2),k:"green"}] }, steps:[
    { t:"Your turn. Set a monthly income and see the three pots.", hold:true } ]},
  { h:"Need or want?", viz:"trio", p:{ rows:true, items:[{e:"🏠",t:"Rent",s:"Need"},{e:"🛒",t:"Groceries",s:"Need"},{e:"🎧",t:"Streaming and takeaways",s:"Want"}] }, steps:[
    { t:"The hard part is being honest about which is which. Rent and groceries are needs.", v:2 },
    { t:"Streaming, takeaways and upgrades are wants, however essential they feel.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Budget from net income","50% needs, 30% wants, 20% saving","Give every dollar a job"] }, steps:[
    { t:"A budget is just a plan: needs, wants and saving.", v:2 },
    { t:"Give every dollar a job before it arrives.", v:3 } ]}
]},

"2-3": { scenes:[
  { h:"Surprises cost money", viz:"trio", p:{ items:[{e:"💼",t:"Job loss",s:"No pay for a while"},{e:"🚿",t:"Broken boiler",s:"A big repair"},{e:"🐶",t:"Vet bill",s:"Out of nowhere"}] }, steps:[
    { t:"Life throws surprises: a lost job, a broken boiler, a vet bill.", v:3 },
    { t:"Without cash set aside, surprises like these end up on a credit card.", v:3 } ]},
  { h:"A cash cushion", viz:"jar", p:{ amt:"$4,500", later:"When trouble hits", still:"No debt needed" }, steps:[
    { t:"An {emergency fund} is cash set aside for genuine surprises, and nothing else." },
    { t:"Keep it where you can reach it instantly, so you never need expensive debt in a crisis." } ]},
  { h:"How big should it be?", viz:"race", p:{ max:9000, unit:"$", rows:[{l:"Aisha's essentials for one month",v:1500,s:1,k:"gold"},{l:"Three months",v:4500,s:2},{l:"Six months",v:9000,s:3}] }, steps:[
    { t:"A common guide is three to six months of essential spending. Aisha's essentials cost $1,500 a month." },
    { t:"Three months is $4,500." },
    { t:"Six months is $9,000." } ]},
  { h:"Getting there", viz:"formula", p:{ f:"Months = Target ÷ Monthly saving", sub:["$4,500","÷","$300","=","15 months"] }, steps:[
    { t:"To see how long it takes, divide the target by what you can save each month." },
    { t:"Saving $300 a month, Aisha reaches $4,500 in 15 months." } ]},
  { h:"Your turn: size your cushion", viz:"play", p:{ sl:[{id:"slE",l:"Essentials a month",min:500,max:5000,val:1800,step:100,pre:"$"},{id:"slM",l:"Months of cover",min:1,max:12,val:6},{id:"slS",l:"Saving a month",min:50,max:1000,val:250,step:50,pre:"$"}],
      out:v=>[{l:"Target fund",v:usd(v.slE*v.slM),k:"gold"},{l:"Time to save it",v:Math.ceil(v.slE*v.slM/v.slS)+" months"}] }, steps:[
    { t:"Your turn. Set your essentials, how many months you want covered, and how fast you can save.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Cash for genuine surprises","Three to six months of essentials","Instant access. Not a holiday fund"] }, steps:[
    { t:"An emergency fund stops a surprise becoming a debt.", v:2 },
    { t:"Keep it instant-access, and keep it for emergencies. It is not a holiday fund.", v:3 } ]}
]},

"2-4": { scenes:[
  { h:"Every yes is a no", viz:"choice", p:{ a:{s:"Option A",t:"Weekend away"}, b:{s:"Option B",t:"Clear a card"}, pick:0 }, steps:[
    { t:"Every time you choose one thing, you give up another." },
    { t:"{Opportunity cost} is the value of the best alternative you gave up." } ]},
  { h:"It is not the price tag", viz:"tags", p:{ items:[{e:"🧳",l:"Weekend away",v:"$300"},{e:"💳",l:"Card debt at 24%",v:"$300"}], pick:1, note:"Saves $72 a year" }, steps:[
    { t:"Spend $300 on a weekend away, and the price tag is $300." },
    { t:"The opportunity cost is what that $300 could have done instead. Clearing card debt at 24% would save $72 a year." } ]},
  { h:"Tom's $500", viz:"rows", p:{ rows:[{l:"New phone",v:"$500",s:1},{l:"Card interest, every year",v:"$120",s:2,k:"coral"},{l:"Real cost of the phone",v:"$620",s:3,k:"gold"}] }, steps:[
    { t:"Tom has $500. He can buy a new phone, or pay off $500 of card debt at 24%." },
    { t:"Clearing the card would save him about $120 of interest a year." },
    { t:"So the phone really costs $500, plus the $120 he keeps paying." } ]},
  { h:"Money that could have grown", viz:"timeline", p:{ dir:"fwd", a:{s:"Today",t:"$1,000"}, b:{s:"A year later at 6%",t:"$1,060"}, op:"+ $60", cap:"What spending it gives up" }, steps:[
    { t:"It works for investing too. Suppose you spend $1,000 instead of investing it at 6%." },
    { t:"The opportunity cost over that year is the $60 it would have earned." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Every yes is a no to something else","The cost is the next best use","Compare before you spend"] }, steps:[
    { t:"Opportunity cost is not the price. It is the next best thing your money could have done.", v:2 },
    { t:"Thinking this way turns every purchase into a comparison.", v:3 } ]}
]},

"2-5": { scenes:[
  { h:"Work backwards from the goal", viz:"flow", p:{ dir:"row", nodes:[{e:"🎯",t:"Target",d:"$12,000"},{e:"📅",t:"Date",d:"4 years"},{e:"💵",t:"Monthly",d:"How much?",k:"gold"}] }, steps:[
    { t:"To save for a goal, start with the target and the date.", v:2 },
    { t:"Then work backwards to the monthly amount.", v:3 } ]},
  { h:"The simple sum", viz:"formula", p:{ f:"Monthly saving = Target ÷ Months", sub:["$12,000","÷","48","=","$250"] }, steps:[
    { t:"Aisha wants $12,000 for a deposit in four years. That is 48 months." },
    { t:"With no interest, she needs to save $250 a month." } ]},
  { h:"Interest does some of the lifting", viz:"race", p:{ max:250, base:200, unit:"$", rows:[{l:"With no interest",v:250,s:1,k:"gold"},{l:"At 4% interest",v:231,s:2}], cap:"Needed each month" }, steps:[
    { t:"But regular savings earn interest too, and that interest compounds." },
    { t:"At 4% interest, about $231 a month gets her there." } ]},
  { h:"Early money works longest", viz:"bars", p:{ max:130, base:0, unit:"$", ns:2, note:"Gold is the interest earned", bars:[{l:"First $100",segs:[{v:100,s:1},{v:22,s:2,k:"gold"}]},{l:"Halfway",segs:[{v:100,s:1},{v:10,s:2,k:"gold"}]},{l:"Last $100",segs:[{v:100,s:1}]}] }, steps:[
    { t:"Each deposit grows for the time it has left. That is its {future value}." },
    { t:"Over five years at 4%, the first $100 earns about $22. The last earns nothing. The earliest money does most of the work." } ]},
  { h:"Your turn: build a pot", viz:"play", p:{ sl:[{id:"slM",l:"Saving a month",min:50,max:1000,val:100,step:10,pre:"$"},{id:"slY",l:"Years",min:1,max:30,val:5},{id:"slR",l:"Interest rate",min:0,max:10,val:4,suf:"%"}],
      out:v=>{ const n=v.slY*12, r=v.slR/1200, fv=r?v.slM*(Math.pow(1+r,n)-1)/r:v.slM*n; return [{l:"You put in",v:usd(v.slM*n)},{l:"Interest",v:usd(fv-v.slM*n),k:"gold"},{l:"Final pot",v:usd(fv),k:"green"}]; } }, steps:[
    { t:"Your turn. Change the monthly amount, the years and the rate, and watch the pot grow.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Target and date first","Then the monthly amount","Interest means you need a little less"] }, steps:[
    { t:"Start with the goal, then work out the monthly amount.", v:2 },
    { t:"And start early. Interest rewards the money that has longest to grow.", v:3 } ]}
]},

"3-1": { scenes:[
  { h:"Borrowing has a price tag", viz:"pay", p:{ a:{e:"🏦",l:"Lender"}, b:{e:"🧍",l:"You"}, amt:"$1,000", back:"+ interest", tag:"The price is the APR" }, steps:[
    { t:"When you borrow, you pay back more than you took. The extra is interest." },
    { t:"{APR}, the annual percentage rate, is the yearly cost of borrowing, including interest and standard fees." } ]},
  { h:"One number to compare", viz:"tags", p:{ items:[{e:"🏦",l:"Loan A",v:"5% APR"},{e:"🏬",l:"Loan B",v:"20% APR"}], pick:0, note:"Cheaper" }, steps:[
    { t:"Because lenders quote it the same way, APR lets you compare one loan with another." },
    { t:"Lower APR, cheaper loan." } ]},
  { h:"Same money, different bill", viz:"bars", p:{ max:1230, base:900, unit:"$", ns:3, note:"$150 more", bars:[{l:"Borrowed",segs:[{v:1000,s:1}]},{l:"At 5% APR",segs:[{v:1000,s:2},{v:50,s:2,k:"gold"}]},{l:"At 20% APR",segs:[{v:1000,s:3},{v:200,s:3,k:"gold"}]}] }, steps:[
    { t:"Borrow $1,000 and repay nothing for a year." },
    { t:"At 5% APR you owe about $1,050." },
    { t:"At 20% APR you owe about $1,200. Same money, $150 more." } ]},
  { h:"Bigger and longer costs more", viz:"formula", p:{ f:"Interest = Balance × APR × Years", sub:["$4,000","×","10%","×","1","=","$400"] }, steps:[
    { t:"Interest is charged on what you still owe. So the bigger the debt, and the longer it lasts, the more you pay." },
    { t:"$4,000 at 10% for one year is $400 of interest." } ]},
  { h:"Your turn: the cost of a loan", viz:"play", p:{ sl:[{id:"slA",l:"Amount borrowed",min:500,max:20000,val:4000,step:500,pre:"$"},{id:"slR",l:"APR",min:1,max:40,val:10,suf:"%"},{id:"slY",l:"Years with nothing repaid",min:1,max:10,val:1}],
      out:v=>{ const o=v.slA*Math.pow(1+v.slR/100,v.slY); return [{l:"You owe",v:usd(o),k:"coral"},{l:"Interest",v:usd(o-v.slA),k:"gold"}]; } }, steps:[
    { t:"Your turn. Change the amount, the rate and the time, and watch the interest grow.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["APR: the yearly cost of borrowing","Compare loans by APR","Bigger and longer means more interest"] }, steps:[
    { t:"APR is the price tag on borrowing.", v:2 },
    { t:"The more you owe, and the longer you owe it, the more it costs.", v:3 } ]}
]},

"3-2": { scenes:[
  { h:"Borrowing up to a limit", viz:"flow", p:{ dir:"row", nodes:[{e:"💳",t:"Spend",d:"Up to your limit"},{e:"📄",t:"Statement",d:"Every month"},{e:"✅",t:"Pay in full",d:"No interest",k:"green"}] }, steps:[
    { t:"A {credit card} lets you borrow up to a limit, and sends you a statement each month.", v:2 },
    { t:"Pay the full statement balance by the due date, and you pay no interest at all.", v:3 } ]},
  { h:"The tempting option", viz:"choice", p:{ a:{s:"Pay in full",t:"$1,000"}, b:{s:"Minimum payment",t:"$25"}, pick:0 }, steps:[
    { t:"The statement also shows a {minimum payment}, often just 1 to 3% of the balance." },
    { t:"It looks like the easy option. It is the expensive one." } ]},
  { h:"Where the $25 goes", viz:"rows", p:{ rows:[{l:"Balance at 24% APR",v:"$1,000",s:1},{l:"Interest this month",v:"$20",s:2,k:"coral"},{l:"Minimum payment",v:"$25",s:3},{l:"Debt actually cleared",v:"$5",s:3,k:"gold"}] }, steps:[
    { t:"Say you owe $1,000 at 24% APR." },
    { t:"One month of interest is about $20. That is $1,000 times 24%, divided by 12." },
    { t:"Pay the $25 minimum, and only $5 comes off the debt." } ]},
  { h:"Years, not months", viz:"chart", p:{ yl:"Balance owed", xl:["Today","7 years"], zero:0, series:[{pts:sim(84,b=>Math.max(0,b*1.02-25),1000),k:"coral",l:"$25 a month",s:1},{pts:sim(84,b=>Math.max(0,b*1.02-100),1000),l:"$100 a month",s:2}] }, steps:[
    { t:"Keep paying $25 a month, and that $1,000 takes nearly seven years to clear." },
    { t:"Pay $100 a month instead, and it is gone in under a year." } ]},
  { h:"Your turn: clear the card", viz:"play", p:{ sl:[{id:"slB",l:"Balance",min:500,max:10000,val:2000,step:100,pre:"$"},{id:"slR",l:"APR",min:5,max:40,val:18,suf:"%"},{id:"slP",l:"Payment a month",min:20,max:1000,val:60,step:10,pre:"$"}],
      out:v=>{ let b=v.slB, m=0, i=0; const r=v.slR/1200; while(b>0.5&&m<600){ const it=b*r; if(v.slP<=it){ m=600; break; } i+=it; b=b+it-v.slP; m++; }
        return m>=600?[{l:"Time to clear",v:"Never",k:"coral"},{l:"Why",v:"Interest ≥ payment"}]:[{l:"Time to clear",v:m<12?m+" months":(m/12).toFixed(1)+" years"},{l:"Interest paid",v:usd(i),k:"coral"}]; } }, steps:[
    { t:"Your turn. Set a balance and a rate, then see what a bigger payment does.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Pay in full: no interest","Minimum payment: mostly interest","Always pay more than the minimum"] }, steps:[
    { t:"Pay in full and a credit card costs nothing.", v:1 },
    { t:"Pay only the minimum and a small debt can last for years.", v:3 } ]}
]},

"3-3": { scenes:[
  { h:"Your repayment reputation", viz:"meter", p:{ val:"720", sub:"Credit score", segs:[{l:"Poor",k:"coral"},{l:"Fair",k:"gold"},{l:"Good",k:"lime"},{l:"Excellent",k:"green"}], at:70, ends:["Riskier","Safer"] }, steps:[
    { t:"A {credit score} is a lender's estimate of how reliably you repay." },
    { t:"It is built from your credit history. The higher the score, the safer you look." } ]},
  { h:"What goes into it", viz:"trio", p:{ rows:true, items:[{e:"⏰",t:"Paying on time",s:"The biggest factor"},{e:"📊",t:"Credit used",s:"How much of your limit"},{e:"📅",t:"History",s:"Age of accounts, new applications"}] }, steps:[
    { t:"The biggest factor is simple: paying on time, every time.", v:1 },
    { t:"Then how much of your available credit you use, how long you have held accounts, and how often you apply for more.", v:3 } ]},
  { h:"Credit utilisation", viz:"formula", p:{ f:"Utilisation = Balance ÷ Credit limit", sub:["$1,500","÷","$5,000","=","30%"] }, steps:[
    { t:"{Credit utilisation} is the share of your limit that you are using." },
    { t:"$1,500 on a $5,000 limit is 30%. Lower is better." } ]},
  { h:"Leo and Nia", viz:"tags", p:{ items:[{e:"🙂",l:"Leo: 30% used, never late",v:"6% APR"},{e:"😬",l:"Nia: maxed out, 2 missed",v:"29% APR"}], pick:0, note:"Cheaper borrowing" }, steps:[
    { t:"Leo uses 30% of his limit and has never missed a payment. Nia has maxed out her card and missed two." },
    { t:"Leo is offered 6% APR. Nia is offered 29%. A higher score means cheaper borrowing." } ]},
  { h:"Looking is free", viz:"choice", p:{ a:{s:"You check your own report",t:"No effect"}, b:{s:"Lots of new applications",t:"Score dips"}, pick:0 }, steps:[
    { t:"Checking your own credit report does not hurt your score. Do it regularly." },
    { t:"Applying for lots of new credit in a short time can." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Pay on time, every time","Use a small share of your limit","Higher score, cheaper borrowing"] }, steps:[
    { t:"Your credit score is your repayment reputation.", v:2 },
    { t:"Look after it, and borrowing gets cheaper.", v:3 } ]}
]},

"3-4": { scenes:[
  { h:"Not all debt is equal", viz:"choice", p:{ a:{s:"Builds something",t:"Good debt"}, b:{s:"Bleeds money",t:"Bad debt"}, pick:0 }, steps:[
    { t:"Debt is a tool. Some debt builds your future, and some just drains it." },
    { t:"The difference comes down to two questions." } ]},
  { h:"Two questions", viz:"trio", p:{ rows:true, items:[{e:"🛍️",t:"What does it buy?",s:"Something lasting, or something gone?"},{e:"💸",t:"What does it cost?",s:"A low rate, or a high one?"}] }, steps:[
    { t:"Question one: what does the money buy? Something that lasts or grows, or something that is quickly gone?" },
    { t:"Question two: what does it cost? A low rate, or a high one?" } ]},
  { h:"Debt that builds", viz:"trio", p:{ items:[{e:"🏠",t:"A home",s:"May grow in value"},{e:"🎓",t:"Education",s:"Raises your pay"},{e:"🏪",t:"A business",s:"Earns income"}] }, steps:[
    { t:"{Good debt|Good debt vs bad debt} funds something that grows in value or earns income: a home, an education, a business.", v:3 },
    { t:"A $200,000 mortgage at 5% buys a home that may hold or grow in value.", v:3 } ]},
  { h:"Debt that bleeds", viz:"rows", p:{ rows:[{l:"Holiday on a credit card",v:"$2,000",s:1},{l:"Rate",v:"24% APR",s:1},{l:"Interest every month",v:"$40",s:2,k:"coral"},{l:"The holiday lasted",v:"1 week",s:3,k:"gold"}] }, steps:[
    { t:"{Bad debt|Good debt vs bad debt} funds things that lose value, at high rates." },
    { t:"$2,000 on a card at 24% costs about $40 a month in interest." },
    { t:"The holiday is over in a week. The bill is not." } ]},
  { h:"The quick test", viz:"trio", p:{ rows:true, items:[{e:"✅",t:"Cheap debt, lasting asset",s:"Can be sensible"},{e:"⚠️",t:"Expensive debt, lasting asset",s:"Think hard"},{e:"❌",t:"Expensive debt, spending",s:"Rarely worth it"}] }, steps:[
    { t:"Cheap debt for a lasting asset can be sensible.", v:1 },
    { t:"Expensive debt for everyday spending rarely is.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Ask what it buys","Ask what it costs","Cheap and lasting beats expensive and gone"] }, steps:[
    { t:"Before you borrow, ask what it buys and what it costs.", v:2 },
    { t:"Debt that builds can be worth it. Debt that bleeds rarely is.", v:3 } ]}
]},

"3-5": { scenes:[
  { h:"A loan secured on a home", viz:"bal", p:{ l:[{l:"Home",t:"$250,000",v:250}], lt:"The price", r:[{l:"Mortgage",t:"$200,000",v:200,k:"blue",s:2},{l:"Deposit",t:"$50,000",v:50,k:"gold",s:1}], rt:"How it is paid for" }, steps:[
    { t:"A {mortgage} is a long loan secured on a property. Your own money goes in first: the deposit." },
    { t:"The mortgage covers the rest. Deposit plus mortgage equals the price." } ]},
  { h:"Loan-to-value", viz:"formula", p:{ f:"LTV = Loan ÷ Property price", sub:["$200,000","÷","$250,000","=","80%"] }, steps:[
    { t:"Loan-to-value, or LTV, is the loan as a share of the price." },
    { t:"$200,000 on a $250,000 home is 80%. A lower LTV usually means a cheaper rate." } ]},
  { h:"Inside the first payment", viz:"mix", p:{ t:"Month 1 payment: $1,170", segs:[{l:"Repays the loan",v:337,t:"$337"},{l:"Interest",v:833,t:"$833"}] }, steps:[
    { t:"$200,000 at 5% over 25 years costs about $1,170 a month. The payment is fixed, but its mix changes." },
    { t:"In month one, interest takes $833. Only about $337 repays the loan." } ]},
  { h:"How the mix shifts", viz:"chart", p:{ yl:"Share of each payment", xl:["Year 1","Year 25"], zero:0, series:[{pts:sim(300,b=>b*(1+.05/12)-1169.18,200000).map(q=>[q[0],q[1]*.05/12]),k:"gold",l:"Interest",s:1},{pts:sim(300,b=>b*(1+.05/12)-1169.18,200000).map(q=>[q[0],1169.18-q[1]*.05/12]),l:"Repaying the loan",s:2}] }, steps:[
    { t:"This is {amortisation|amortisation (loan)}. Early payments are mostly interest on the big balance." },
    { t:"As the balance falls, more of each payment repays the loan itself." } ]},
  { h:"The total bill", viz:"rows", p:{ rows:[{l:"Borrowed",v:"$200,000",s:1},{l:"Interest over 25 years",v:"≈ $150,000",s:2,k:"coral"},{l:"Total paid",v:"≈ $350,000",s:2,k:"gold"}] }, steps:[
    { t:"You borrowed $200,000." },
    { t:"Over 25 years you pay back about $350,000. Roughly $150,000 of that is interest." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Deposit + mortgage = price","Early payments are mostly interest","Lower LTV, cheaper rate"] }, steps:[
    { t:"A mortgage is a long loan with a fixed payment and a changing mix.", v:2 },
    { t:"A bigger deposit means a lower LTV, and usually a cheaper rate.", v:3 } ]}
]},

"4-1": { scenes:[
  { h:"What you get back", viz:"formula", p:{ f:"Return = (End value − Start value) ÷ Start value", sub:["$400","÷","$5,000","=","8%"] }, steps:[
    { t:"{Return} is what an investment pays you, as income or as a rise in price. It is usually quoted as a percentage a year." },
    { t:"Invest $5,000, and a year later it is worth $5,400. That is a return of 8%." } ]},
  { h:"What could go wrong", viz:"chart", p:{ yl:"Value over time", series:[{pts:[[0,100],[8,104]],l:"Savings account",s:1},{pts:[[0,100],[1,109],[2,95],[3,113],[4,88],[5,103],[6,120],[7,98],[8,116]],k:"gold",l:"A new company's shares",s:2}] }, steps:[
    { t:"{Risk} is the chance that the outcome differs from what you expected. Especially the chance of losing money." },
    { t:"A savings account barely moves. A young company's shares can swing wildly." } ]},
  { h:"The trade-off", viz:"trio", p:{ rows:true, items:[{e:"🏦",t:"Savings account",s:"About 4%, almost no risk"},{e:"📜",t:"Bonds",s:"A bit more return, a bit more risk"},{e:"🚀",t:"A new company's shares",s:"Maybe +15%, maybe −40%"}] }, steps:[
    { t:"Higher expected returns come with higher risk. A savings account pays about 4%, with almost no risk.", v:1 },
    { t:"Shares in a new company might return 15%, or lose 40%. The extra possible return is the price of accepting that risk.", v:3 } ]},
  { h:"Return has two parts", viz:"rows", p:{ rows:[{l:"Bought for",v:"$2,000",s:1},{l:"Sold for",v:"$2,300",s:1},{l:"Price gain",v:"$300",s:2},{l:"Dividends along the way",v:"$100",s:2},{l:"Total return",v:"20%",s:3,k:"gold"}] }, steps:[
    { t:"Shares bought for $2,000 are later sold for $2,300." },
    { t:"That is a $300 gain, plus $100 of dividends paid along the way." },
    { t:"$400 on $2,000 is a total return of 20%." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Return: what you get back","Risk: how wrong it could go","More return means more risk"] }, steps:[
    { t:"Return is the reward. Risk is the price.", v:2 },
    { t:"Nobody pays extra return for free.", v:3 } ]}
]},

"4-2": { scenes:[
  { h:"Investments come in families", viz:"trio", p:{ rows:true, items:[{e:"💵",t:"Cash",s:"Safest, lowest return"},{e:"📜",t:"Bonds",s:"Loans that pay interest"},{e:"📈",t:"Shares",s:"Part-ownership of companies"},{e:"🏠",t:"Property",s:"Buildings and land"}] }, steps:[
    { t:"An {asset class} is a family of investments that behave in a similar way. The safest is {cash}: low risk, low return." },
    { t:"{Bonds} are loans to governments or companies. They pay interest." },
    { t:"{Shares} are part-ownership of companies, with higher risk and higher return." },
    { t:"{Property} is the fourth. {Commodities}, like gold and oil, are another." } ]},
  { h:"Lender or owner?", viz:"trio", p:{ items:[{e:"📜",t:"Bond",s:"You are a lender"},{e:"📈",t:"Share",s:"You are an owner"}] }, steps:[
    { t:"One difference to remember. A bond is a loan." },
    { t:"A share is ownership. Bondholders are lenders, and shareholders are owners." } ]},
  { h:"Sam's $10,000", viz:"mix", p:{ t:"Sam's $10,000", segs:[{l:"Cash",v:20,t:"$2,000"},{l:"Bonds",v:30,t:"$3,000"},{l:"Shares",v:50,t:"$5,000"}], note:"20% · 30% · 50%", ns:2 }, steps:[
    { t:"Sam has $10,000: $2,000 in cash, $3,000 in bonds and $5,000 in shares." },
    { t:"That is 20%, 30% and 50%, spread across three asset classes." } ]},
  { h:"Your turn: mix a portfolio", viz:"play", p:{ sl:[{id:"slA",l:"Amount",min:1000,max:100000,val:8000,step:1000,pre:"$"},{id:"slS",l:"In shares",min:0,max:100,val:50,step:5,suf:"%"}],
      out:v=>[{l:"Shares",v:usd(v.slA*v.slS/100),k:"green"},{l:"Cash and bonds",v:usd(v.slA*(100-v.slS)/100),k:"gold"}], bar:v=>v.slS }, steps:[
    { t:"Your turn. Pick an amount, then choose how much of it goes into shares.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Cash, bonds, shares, property","Each has its own risk and return","Most portfolios mix them"] }, steps:[
    { t:"Each asset class has its own balance of risk and return.", v:2 },
    { t:"Most investors hold a mix of them.", v:3 } ]}
]},

"4-3": { scenes:[
  { h:"All in one company", viz:"count", p:{ e:"🥚", label:"Ella: everything in one company", from:10000, to:5000, unit:"$", badge:"−50%", a:"Invested", b:"After the fall", k:"coral" }, steps:[
    { t:"Ella puts $10,000 into a single company." },
    { t:"It drops 50%. She has $5,000 left." } ]},
  { h:"Spread across twenty", viz:"grid", p:{ note:"$10,000", n:20, lose:1, e:"🏢", cap:"Ola: 20 companies, $500 each", after:"One halves: −$250" }, steps:[
    { t:"Ola spreads her $10,000 across 20 companies, with $500 in each." },
    { t:"One of them drops 50%. That costs her $250, or just 2.5%." } ]},
  { h:"Why it works", viz:"chart", p:{ yl:"Value over time", series:[{pts:[[0,100],[1,111],[2,95],[3,116],[4,100],[5,121]],k:"muted",l:"Company A",s:1},{pts:[[0,100],[1,95],[2,112],[3,97],[4,118],[5,107]],k:"gold",l:"Company B",s:1},{pts:[[0,100],[1,103],[2,103.5],[3,106.5],[4,109],[5,114]],l:"The mix",s:2}] }, steps:[
    { t:"{Diversification} works because investments do not all move together." },
    { t:"When one falls, another may rise. So the mix is smoother than any single piece." } ]},
  { h:"A quick sum", viz:"rows", p:{ rows:[{l:"$20,000 across 10 companies",v:"$2,000 each",s:1},{l:"One goes bust",v:"−$2,000",s:2,k:"coral"},{l:"You still have",v:"$18,000",s:2,k:"gold"}] }, steps:[
    { t:"Spread $20,000 equally across 10 companies, and each one holds $2,000." },
    { t:"If one goes bust, you lose $2,000. The other $18,000 is untouched." } ]},
  { h:"What it cannot fix", viz:"trio", p:{ rows:true, items:[{e:"✅",t:"Company risk",s:"One firm's bad news. Spread away"},{e:"⚠️",t:"Market risk",s:"Everything falls together. Stays"}] }, steps:[
    { t:"Diversification removes the risk that is specific to one company." },
    { t:"It does not remove the risk of the whole market falling." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Spread across many investments","One bad result cannot sink you","Market-wide falls still hurt"] }, steps:[
    { t:"Spread your money out, so one bad bet cannot sink you.", v:2 },
    { t:"Just remember that a falling market takes almost everything down with it.", v:3 } ]}
]},

"4-4": { scenes:[
  { h:"Three words to know", viz:"trio", p:{ rows:true, items:[{e:"📋",t:"Index",s:"A list that tracks a market"},{e:"🧺",t:"Index fund",s:"Holds every company on the list"},{e:"🎟️",t:"ETF",s:"An index fund you trade like a share"}] }, steps:[
    { t:"An {index} is a list of companies that tracks a market, like the S&P 500 or the FTSE 100." },
    { t:"An {index fund} holds every company in the index, in proportion. You get the market's return without picking winners." },
    { t:"An {ETF}, or exchange-traded fund, is an index fund that trades on the stock exchange like a share." } ]},
  { h:"One purchase, 500 companies", viz:"flow", p:{ dir:"row", nodes:[{e:"🧍",t:"Ola",d:"Pays $80"},{e:"🧺",t:"S&P 500 ETF",d:"One unit"},{e:"🏢",t:"500 companies",d:"A slice of each",k:"green"}] }, steps:[
    { t:"Instead of choosing between 500 companies, Ola buys one unit of an S&P 500 ETF for $80.", v:2 },
    { t:"She now owns a tiny slice of all 500. Her fund rises and falls with the index.", v:3 } ]},
  { h:"Cheap by design", viz:"formula", p:{ f:"Your return = Market return − Fund fee", sub:["7%","−","0.2%","=","6.8%"] }, steps:[
    { t:"Nobody is paid to pick stocks, so index funds are cheap." },
    { t:"If the market returns 7% and the fund charges 0.2%, you keep 6.8%." } ]},
  { h:"Why people choose them", viz:"trio", p:{ items:[{e:"🏷️",t:"Cheap",s:"Tiny fees"},{e:"🧺",t:"Diversified",s:"Hundreds of companies"},{e:"😌",t:"Simple",s:"No stock picking"}] }, steps:[
    { t:"Index funds are cheap, diversified and simple.", v:3 },
    { t:"That makes them the default choice for most long-term investors.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Index: a list that tracks a market","Index fund: owns the whole list","ETF: an index fund traded like a share"] }, steps:[
    { t:"An index fund buys the whole market in one go.", v:2 },
    { t:"An ETF is the version you can buy and sell like a share.", v:3 } ]}
]},

"4-5": { scenes:[
  { h:"Fees come off your return", viz:"formula", p:{ f:"Net return = Fund return − Fees", sub:["8%","−","1.5%","=","6.5%"] }, steps:[
    { t:"Investment {fees} are charged as a percentage of your pot every year, whether you make money or not." },
    { t:"They come straight off your return. A fund that makes 8%, with 1.5% of fees, leaves you 6.5%." } ]},
  { h:"Add them all up", viz:"rows", p:{ rows:[{l:"Fund charge",v:"0.75%",s:1},{l:"Platform fee",v:"0.25%",s:1},{l:"Trading costs",v:"0.10%",s:1},{l:"Total, every year",v:"1.10%",s:2,k:"gold"}] }, steps:[
    { t:"Look for the total: the fund charge, the platform fee and trading costs together." },
    { t:"Small numbers. But they add up, and they repeat every single year." } ]},
  { h:"Thirty years later", viz:"race", p:{ max:76000, unit:"$", rows:[{l:"7% a year, no fee",v:76000,s:1},{l:"6% a year, after a 1% fee",v:57000,s:2,k:"gold"}], cap:"$10,000 invested for 30 years" }, steps:[
    { t:"$10,000 growing at 7% a year for 30 years reaches about $76,000." },
    { t:"Take 1% a year off for fees, and it reaches about $57,000." } ]},
  { h:"The bill", viz:"rows", p:{ rows:[{l:"Without the fee",v:"$76,000",s:1},{l:"With a 1% fee",v:"$57,000",s:1},{l:"What the fee cost",v:"$19,000",s:2,k:"gold"}] }, steps:[
    { t:"That 1% fee cost $19,000.", v:2 },
    { t:"A quarter of the final pot. Fees compound against you, just as returns compound for you.", v:2 } ]},
  { h:"Your turn: the price of a fee", viz:"play", p:{ sl:[{id:"slY",l:"Years invested",min:1,max:40,val:30},{id:"slR",l:"Return before fees",min:1,max:12,val:7,suf:"%"},{id:"slF",l:"Yearly fee",min:0,max:3,val:1,step:.1,suf:"%"}],
      out:v=>{ const a=10000*Math.pow(1+v.slR/100,v.slY), b=10000*Math.pow(1+(v.slR-v.slF)/100,v.slY); return [{l:"No fee",v:usd(a)},{l:"After fees",v:usd(b),k:"green"},{l:"Fee cost",v:usd(a-b),k:"coral"}]; }, bar:v=>100*Math.pow(1+(v.slR-v.slF)/100,v.slY)/Math.pow(1+v.slR/100,v.slY) }, steps:[
    { t:"Your turn. This is $10,000 invested. Change the years and the fee, and see how much of the pot you keep.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Fees come off every year","They compound against you","Check the total before you invest"] }, steps:[
    { t:"A small yearly fee becomes a huge bill over decades.", v:2 },
    { t:"So always check the total cost before you invest.", v:3 } ]}
]},

"4-6": { scenes:[
  { h:"Prices swing", viz:"chart", p:{ yl:"Value over 20 years", xl:["Today","20 years"], series:[{pts:curve(x=>100*Math.pow(1.07,x)*(1+.15*Math.sin(x*1.9)+.06*Math.sin(x*4.3)),0,20,60),l:"Shares",s:1},{pts:curve(x=>100*Math.pow(1.03,x),0,20,8),k:"muted",l:"Cash",s:2}] }, steps:[
    { t:"{Volatility} is how much an investment's price swings." },
    { t:"Shares can fall 20% in a single year, and still beat cash over twenty." } ]},
  { h:"Falls need bigger rises", viz:"rows", p:{ rows:[{l:"Start",v:"$1,000",s:1},{l:"Falls 20%",v:"$800",s:2,k:"coral"},{l:"Rises 25%",v:"$1,000",s:3,k:"gold"}] }, steps:[
    { t:"One thing to know about swings: a fall needs a bigger rise to recover." },
    { t:"$1,000 that falls 20% is worth $800." },
    { t:"It then needs a 25% rise just to get back to $1,000." } ]},
  { h:"How long until you need it?", viz:"timeline", p:{ dir:"fwd", a:{s:"Today",t:"Invest"}, b:{s:"Your time horizon",t:"Spend"}, op:"How long?", cap:"The gap is what matters" }, steps:[
    { t:"Your {time horizon} is how long until you need the money." },
    { t:"It decides how much volatility you can afford." } ]},
  { h:"Ella and Leo", viz:"trio", p:{ rows:true, items:[{e:"🏠",t:"Ella: needs it next year",s:"Flat deposit. Keeps it in cash"},{e:"🌴",t:"Leo: needs it in 40 years",s:"Retirement. Mostly shares"}] }, steps:[
    { t:"Ella needs $5,000 for a deposit next year. A bad year could hit just when she needs it, so she keeps it in cash." },
    { t:"Leo is 25 and saving for retirement in 40 years. A crash in year three is irrelevant by year forty, so he holds mostly shares." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Volatility: how much prices swing","Long horizon: you can ride it out","Short horizon: keep it safe"] }, steps:[
    { t:"Short-term noise, long-term signal.", v:2 },
    { t:"The longer you can wait, the more swings you can afford.", v:3 } ]}
]},

// ===== Corporate Finance (units 5 and 6). Brewline's figures match the Analyser: $000, shown as "$2,400k". =====
"5-1": { scenes:[
  { h:"Three statements, three questions", viz:"trio", p:{ rows:true, items:[{e:"📈",t:"Income statement",s:"Did we make money?"},{e:"⚖️",t:"Balance sheet",s:"What do we own and owe?"},{e:"💧",t:"Cash flow statement",s:"Where did the cash go?"}] }, steps:[
    { t:"Companies report in three linked statements. The {income statement} shows profit over a period: did we make money?" },
    { t:"The {balance sheet} shows what the company owns and owes on a single date." },
    { t:"The {cash flow statement} shows cash coming in and going out." } ]},
  { h:"Two films and a photo", viz:"trio", p:{ items:[{e:"🎬",t:"A film",s:"Income and cash flow: a whole year"},{e:"📸",t:"A photo",s:"Balance sheet: one moment"}] }, steps:[
    { t:"Two of them are like a film. The income statement and the cash flow statement cover a whole period." },
    { t:"The balance sheet is a photo: one moment in time." } ]},
  { h:"Meet Brewline", viz:"rows", p:{ rows:[{l:"Profit last year",v:"$315k",s:1},{l:"Assets it holds",v:"$1,630k",s:2},{l:"Cash at year end",v:"$150k",s:3}] }, steps:[
    { t:"We will follow one company throughout: Brewline, a chain of 12 coffee shops. Last year it made a profit of $315,000. That comes from the income statement." },
    { t:"It holds $1.63 million of assets. That comes from the balance sheet." },
    { t:"And it ended the year with $150,000 of cash. That comes from the cash flow statement." } ]},
  { h:"Who reads them", viz:"trio", p:{ rows:true, items:[{e:"📈",t:"Investors",s:"Is it worth owning?"},{e:"🏦",t:"Lenders",s:"Can it repay?"},{e:"👔",t:"Managers",s:"What needs fixing?"},{e:"🏛️",t:"Tax authority",s:"How much is owed?"}] }, steps:[
    { t:"Investors read them to decide whether the company is worth owning. Lenders, to see whether it can repay.", v:2 },
    { t:"Managers use them to run the business, and the tax authority to work out what is owed.", v:4 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Income statement: profit over a period","Balance sheet: owned and owed on one date","Cash flow statement: cash in and out"] }, steps:[
    { t:"Three statements, three questions: did we make money, what are we worth, and where did the cash go?", v:3 } ]}
]},

"5-2": { scenes:[
  { h:"Profit is built top to bottom", viz:"flow", p:{ nodes:[{t:"Revenue",d:"Total sales"},{t:"Gross profit",d:"After the cost of the product"},{t:"EBIT",d:"After running costs"},{t:"Net income",d:"After interest and tax",k:"gold"}] }, steps:[
    { t:"The income statement runs from top to bottom. It starts with {revenue}: total sales.", v:1 },
    { t:"Costs come off layer by layer, until you reach {net income}: the bottom line.", v:4 } ]},
  { h:"From sales to gross profit", viz:"bars", p:{ max:2500, base:0, unit:"$k", bars:[{l:"Revenue",segs:[{v:2400,s:1}]},{l:"Cost of sales",segs:[{v:960,s:2,k:"gold"}]},{l:"Gross profit",segs:[{v:1440,s:3}]}] }, steps:[
    { t:"Brewline sold $2.4 million of coffee and food." },
    { t:"The beans, milk and cups cost $960,000. That is the {cost of sales}." },
    { t:"What is left is {gross profit}: $1.44 million." } ]},
  { h:"Then the running costs", viz:"rows", p:{ rows:[{l:"Gross profit",v:"$1,440k",s:1},{l:"Operating costs",v:"−$840k",s:1,k:"coral"},{l:"EBITDA",v:"$600k",s:2,k:"green"},{l:"Depreciation and amortisation",v:"−$120k",s:3,k:"coral"},{l:"EBIT",v:"$480k",s:3,k:"gold"}] }, steps:[
    { t:"Next come {operating costs}: wages, rent and marketing. $840,000." },
    { t:"That leaves {EBITDA} of $600,000." },
    { t:"Take off {depreciation and amortisation} of $120,000, and you have {EBIT}, the operating profit: $480,000." } ]},
  { h:"Lenders, then the taxman", viz:"rows", p:{ rows:[{l:"EBIT",v:"$480k",s:1},{l:"Interest",v:"−$60k",s:1,k:"coral"},{l:"Profit before tax",v:"$420k",s:2},{l:"Tax at 25%",v:"−$105k",s:2,k:"coral"},{l:"Net income",v:"$315k",s:3,k:"gold"}] }, steps:[
    { t:"From EBIT, the lenders are paid first: $60,000 of interest." },
    { t:"That leaves {profit before tax} of $420,000. Tax at 25% takes $105,000." },
    { t:"What remains is net income: $315,000. It belongs to the shareholders." } ]},
  { h:"Your turn: build a profit", viz:"play", p:{ sl:[{id:"slR",l:"Revenue",min:1000,max:6000,val:5000,step:100,pre:"$",suf:"k"},{id:"slC",l:"Cost of sales",min:20,max:70,val:40,suf:"% of sales"},{id:"slO",l:"Operating costs",min:10,max:50,val:36,suf:"% of sales"}],
      out:v=>{ const g=v.slR*(1-v.slC/100), e=g-v.slR*v.slO/100; return [{l:"Gross profit",v:kd(g)},{l:"EBITDA",v:kd(e),k:e<0?"coral":"green"}]; }, bar:v=>100-v.slC-v.slO }, steps:[
    { t:"Your turn. Change the sales and the two layers of cost, and watch what is left.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Revenue at the top","Costs come off in layers","Net income is the bottom line"] }, steps:[
    { t:"Revenue at the top, net income at the bottom.", v:2 },
    { t:"Every line in between is a layer of cost coming off.", v:3 } ]}
]},

"5-3": { scenes:[
  { h:"Profit as a percentage", viz:"formula", p:{ f:"Margin = Profit ÷ Revenue", sub:["$1,440k","÷","$2,400k","=","60%"] }, steps:[
    { t:"A {margin} turns profit into a percentage of revenue. That lets you compare businesses of different sizes." },
    { t:"Brewline's {gross margin} is its gross profit divided by its revenue: 60%." } ]},
  { h:"Three margins", viz:"race", p:{ max:60, unit:"%", rows:[{l:"Gross margin",v:60,s:1},{l:"Operating margin",v:20,s:2,k:"gold"},{l:"Net margin",v:13,s:3,k:"coral"}] }, steps:[
    { t:"There are three to know, and each one sits a layer lower. Gross margin: 60%." },
    { t:"{Operating margin} is EBIT divided by revenue: 20%." },
    { t:"{Net margin} is net income divided by revenue: about 13%." } ]},
  { h:"Where each dollar goes", viz:"mix", p:{ t:"Every $1 of Brewline's sales", segs:[{l:"Beans, milk and cups",v:40,t:"40¢"},{l:"Running costs and depreciation",v:40,t:"40¢"},{l:"Interest and tax",v:7,t:"7¢"},{l:"Left for shareholders",v:13,t:"13¢"}] }, steps:[
    { t:"Think of each dollar of sales. 40 cents pays for the product, so 60 cents survives the beans." },
    { t:"After running costs, interest and tax, 13 cents reaches the shareholders." } ]},
  { h:"Small against large", viz:"tags", p:{ items:[{e:"☕",l:"Brewline: $2.4m of sales",v:"20%"},{e:"🏬",l:"A giant: $900m of sales",v:"12%"}], pick:0, note:"Keeps more" }, steps:[
    { t:"Margins make a small company comparable with a giant." },
    { t:"A chain with far bigger sales, but an operating margin of 12%, keeps less of each dollar than Brewline does at 20%." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Margin = profit ÷ revenue","Gross, operating, net: a layer lower each time","Use margins to compare companies"] }, steps:[
    { t:"A margin is profit as a share of sales.", v:2 },
    { t:"Each step down shows how much another layer of costs takes.", v:3 } ]}
]},

"5-4": { scenes:[
  { h:"Owns, owes, belongs", viz:"trio", p:{ items:[{e:"🏪",t:"Assets",s:"What it owns or is owed"},{e:"🧾",t:"Liabilities",s:"What it owes"},{e:"👥",t:"Equity",s:"What belongs to shareholders"}] }, steps:[
    { t:"The balance sheet lists three things on one date. {Assets}: what the company owns or is owed." },
    { t:"{Liabilities}: what it owes." },
    { t:"And {equity}: what belongs to the shareholders." } ]},
  { h:"It always balances", viz:"bal", p:{ l:[{l:"Assets",t:"$1,630k",v:1630}], lt:"What it has", r:[{l:"Liabilities",t:"$730k",v:730,k:"blue",s:2},{l:"Equity",t:"$900k",v:900,k:"gold",s:2}], rt:"Who paid for it", es:2 }, steps:[
    { t:"Brewline has $1.63 million of assets." },
    { t:"Everything a company has was paid for by someone: lenders and suppliers, or the owners. So assets always equal liabilities plus equity." } ]},
  { h:"Inside Brewline's balance sheet", viz:"rows", p:{ rows:[{l:"Owed to suppliers",v:"$230k",s:1},{l:"Bank loan",v:"$500k",s:1},{l:"Total liabilities",v:"$730k",s:1,k:"coral"},{l:"Share capital",v:"$300k",s:2},{l:"Retained earnings",v:"$600k",s:2},{l:"Total equity",v:"$900k",s:2,k:"gold"}] }, steps:[
    { t:"Liabilities: $230,000 of {payables} owed to suppliers, and a $500,000 bank loan. $730,000 in total." },
    { t:"Equity: $300,000 of {share capital} put in by the owners, plus $600,000 of {retained earnings}, the profits kept in the business. $900,000 in total." } ]},
  { h:"Find the missing piece", viz:"formula", p:{ f:"Equity = Assets − Liabilities", sub:["$900k","−","$350k","=","$550k"] }, steps:[
    { t:"Because it always balances, you can find any one piece from the other two." },
    { t:"Assets of $900,000 and liabilities of $350,000 mean equity of $550,000." } ]},
  { h:"Your turn: balance it", viz:"play", p:{ sl:[{id:"slA",l:"Assets",min:500,max:5000,val:1630,step:10,pre:"$",suf:"k"},{id:"slL",l:"Liabilities",min:0,max:5000,val:730,step:10,pre:"$",suf:"k"}],
      out:v=>[{l:"Equity",v:kd(v.slA-v.slL),k:v.slA<v.slL?"coral":"gold"},{l:"Funded by owners",v:v.slA<v.slL?"Insolvent":Math.round(100*(v.slA-v.slL)/v.slA)+"%"}], bar:v=>100*(v.slA-v.slL)/v.slA }, steps:[
    { t:"Your turn. Move assets and liabilities, and equity fills the gap.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Assets: what it has","Liabilities + equity: who paid for it","The two sides always match"] }, steps:[
    { t:"Assets on one side. Liabilities and equity on the other.", v:2 },
    { t:"The two sides always match.", v:3 } ]}
]},

"5-5": { scenes:[
  { h:"Cash moves in three buckets", viz:"trio", p:{ rows:true, items:[{e:"⚙️",t:"Operating",s:"Running the business"},{e:"🏗️",t:"Investing",s:"Buying or selling long-lived assets"},{e:"🏦",t:"Financing",s:"Lenders and shareholders"}] }, steps:[
    { t:"The cash flow statement tracks actual cash, in three buckets. {Operating cash flow} is cash from running the business." },
    { t:"{Investing cash flow} is cash spent on long-lived assets, like shop fit-outs. That spending is called {capital expenditure}." },
    { t:"{Financing cash flow} is cash from or to lenders and shareholders: loans, repayments and {dividends}." } ]},
  { h:"Brewline's year in cash", viz:"rows", p:{ rows:[{l:"Operating",v:"+$425k",s:1,k:"green"},{l:"Investing: new shops",v:"−$260k",s:2,k:"coral"},{l:"Financing: loan and dividends",v:"−$200k",s:3,k:"coral"},{l:"Change in cash",v:"−$35k",s:4,k:"gold"}] }, steps:[
    { t:"Running the shops brought in $425,000." },
    { t:"Opening new shops cost $260,000." },
    { t:"Repaying $100,000 of loan, and paying $100,000 of dividends, took another $200,000." },
    { t:"Add the three buckets together, and cash fell by $35,000." } ]},
  { h:"From opening to closing", viz:"timeline", p:{ dir:"fwd", a:{s:"Opening cash",t:"$185k"}, b:{s:"Closing cash",t:"$150k"}, op:"−$35k", cap:"The three buckets explain the change" }, steps:[
    { t:"Cash started the year at $185,000." },
    { t:"It ended at $150,000. The three buckets explain every dollar of the change." } ]},
  { h:"Which bucket?", viz:"trio", p:{ rows:true, items:[{e:"☕",t:"Selling coffee",s:"Operating"},{e:"🛠️",t:"Buying an espresso machine",s:"Investing"},{e:"💸",t:"Paying a dividend",s:"Financing"}] }, steps:[
    { t:"Selling coffee is operating. Buying an espresso machine that lasts for years is investing.", v:2 },
    { t:"Paying a dividend to shareholders is financing.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Operating: running the business","Investing: long-lived assets","Financing: lenders and owners"] }, steps:[
    { t:"Three buckets: operating, investing and financing.", v:3 },
    { t:"Together they add up to the change in cash.", v:3 } ]}
]},

"5-6": { scenes:[
  { h:"One system", viz:"flow", p:{ dir:"row", nodes:[{e:"📈",t:"Income statement",s:1},{e:"💧",t:"Cash flow statement",s:1},{e:"⚖️",t:"Balance sheet",s:1}] }, steps:[
    { t:"The three statements are one system. Numbers travel between them." },
    { t:"Follow one number, net income, and you can see how." } ]},
  { h:"Net income travels", viz:"flow", p:{ nodes:[{e:"📈",t:"Net income",d:"Bottom of the income statement",v:"$315k"},{e:"💧",t:"Starts operating cash flow",d:"Top of the cash flow statement"},{e:"⚖️",t:"Added to retained earnings",d:"On the balance sheet",k:"gold"}] }, steps:[
    { t:"Net income is the bottom of the income statement. It is also the first line of operating cash flow.", v:2 },
    { t:"And it is added to {retained earnings} on the balance sheet.", v:3 } ]},
  { h:"Retained earnings", viz:"rows", p:{ rows:[{l:"Opening retained earnings",v:"$385k",s:1},{l:"Net income",v:"+$315k",s:2,k:"green"},{l:"Dividends paid",v:"−$100k",s:2,k:"coral"},{l:"Closing retained earnings",v:"$600k",s:3,k:"gold"}] }, steps:[
    { t:"Brewline started the year with $385,000 of retained earnings." },
    { t:"It earned $315,000, and paid out $100,000 in dividends." },
    { t:"So retained earnings end the year at $600,000." } ]},
  { h:"Depreciation comes back", viz:"rows", p:{ rows:[{l:"Net income",v:"$315k",s:1},{l:"Add back depreciation",v:"+$120k",s:2,k:"green"},{l:"Profit plus depreciation",v:"$435k",s:2,k:"gold"}] }, steps:[
    { t:"Depreciation reduced profit, but no cash left the business." },
    { t:"So the cash flow statement adds it back: $120,000." } ]},
  { h:"Cash appears twice", viz:"rows", p:{ rows:[{l:"Closing cash, cash flow statement",v:"$150k",s:1},{l:"Cash, balance sheet",v:"$150k",s:2},{l:"The two must match",v:"✓",s:2,k:"green"}] }, steps:[
    { t:"Closing cash on the cash flow statement is $150,000." },
    { t:"It is the very same number as the cash line on the balance sheet." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Net income feeds cash flow and retained earnings","Depreciation is added back","Closing cash sits on the balance sheet"] }, steps:[
    { t:"One number travels through all three statements.", v:2 },
    { t:"Change one line, and the others have to move with it.", v:3 } ]}
]},

"5-7": { scenes:[
  { h:"Profitable, and short of cash", viz:"count", p:{ e:"☕", label:"Brewline's cash this year", from:185, to:150, unit:"$k", badge:"−$35k", a:"Start", b:"End", k:"coral", tag:"Profit: $315k" }, steps:[
    { t:"Brewline made a profit of $315,000 last year.", v:1 },
    { t:"Yet its cash went down, by $35,000. Profit and cash are not the same thing.", v:3 } ]},
  { h:"When it is counted", viz:"trio", p:{ items:[{e:"🧾",t:"Profit",s:"Counted when earned or incurred"},{e:"💵",t:"Cash",s:"Counted when money moves"}] }, steps:[
    { t:"Profit counts sales when they are earned, and costs when they are incurred. This is {accrual accounting}." },
    { t:"Cash only counts when money actually moves." } ]},
  { h:"Four timing gaps", viz:"trio", p:{ rows:true, items:[{e:"🕒",t:"Receivables",s:"Customers pay late"},{e:"📦",t:"Inventory",s:"Stock is bought early"},{e:"🤝",t:"Payables",s:"Suppliers are paid later"},{e:"🏗️",t:"Capex",s:"Cash now, profit slowly"}] }, steps:[
    { t:"Customers pay late: those are {receivables}. Stock is bought before it sells: that is {inventory}.", v:2 },
    { t:"Suppliers are paid later: {payables}. And capital expenditure hits cash at once, but reaches profit slowly, through depreciation.", v:4 } ]},
  { h:"From profit to operating cash", viz:"rows", p:{ rows:[{l:"Net income",v:"$315k",s:1},{l:"Depreciation added back",v:"+$120k",s:1,k:"green"},{l:"More inventory",v:"−$20k",s:2,k:"coral"},{l:"More receivables",v:"−$20k",s:2,k:"coral"},{l:"More payables",v:"+$30k",s:2,k:"green"},{l:"Operating cash flow",v:"$425k",s:3,k:"gold"}] }, steps:[
    { t:"Start with net income of $315,000, and add back $120,000 of depreciation." },
    { t:"More stock and more unpaid customer bills absorb $40,000. Paying suppliers later releases $30,000." },
    { t:"Operating cash flow: $425,000." } ]},
  { h:"Then the cash went out", viz:"rows", p:{ rows:[{l:"Operating cash flow",v:"+$425k",s:1,k:"green"},{l:"New shops",v:"−$260k",s:2,k:"coral"},{l:"Loan repayment",v:"−$100k",s:2,k:"coral"},{l:"Dividends",v:"−$100k",s:2,k:"coral"},{l:"Change in cash",v:"−$35k",s:3,k:"gold"}] }, steps:[
    { t:"So the shops generated $425,000 of cash." },
    { t:"But new shops, a loan repayment and dividends used $460,000." },
    { t:"That is how a profitable company saw its cash fall. A fast-growing one can even run out." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Profit: counted when earned","Cash: counted when paid","Always watch both"] }, steps:[
    { t:"Profit is an opinion about the year. Cash is a fact.", v:2 },
    { t:"A company needs both, so always watch both.", v:3 } ]}
]},

"5-8": { scenes:[
  { h:"Can it pay its bills?", viz:"formula", p:{ f:"Current ratio = Current assets ÷ Current liabilities", sub:["$390k","÷","$230k","=","1.7"] }, steps:[
    { t:"Ratios put the numbers in context. The {current ratio} asks: can the company pay the bills due within a year?" },
    { t:"Brewline has $390,000 of current assets against $230,000 of current liabilities. A ratio of about 1.7. Comfortable." } ]},
  { h:"How much is borrowed?", viz:"formula", p:{ f:"Debt-to-equity = Total debt ÷ Equity", sub:["$500k","÷","$900k","=","0.56"] }, steps:[
    { t:"{Debt-to-equity} compares what is borrowed with what is owned." },
    { t:"$500,000 of debt against $900,000 of equity is about 0.56. Moderately borrowed." } ]},
  { h:"How hard is the owners' money working?", viz:"formula", p:{ f:"ROE = Net income ÷ Equity", sub:["$315k","÷","$900k","=","35%"] }, steps:[
    { t:"{Return on equity}, or ROE, is net income divided by equity." },
    { t:"Brewline earns $315,000 on $900,000 of equity: 35%. Very profitable for its owners." } ]},
  { h:"Brewline at a glance", viz:"trio", p:{ items:[{e:"✅",t:"1.7",s:"Can pay its bills"},{e:"⚖️",t:"0.56",s:"Moderately borrowed"},{e:"🚀",t:"35%",s:"Strong return for owners"}] }, steps:[
    { t:"Three numbers, one picture: comfortable, moderately borrowed, and very profitable.", v:3 },
    { t:"A ratio only means something next to another one: last year's, or a competitor's.", v:3 } ]},
  { h:"Your turn: the current ratio", viz:"play", p:{ sl:[{id:"slA",l:"Current assets",min:100,max:1000,val:600,step:10,pre:"$",suf:"k"},{id:"slL",l:"Current liabilities",min:100,max:1000,val:400,step:10,pre:"$",suf:"k"}],
      out:v=>{ const r=v.slA/v.slL; return [{l:"Current ratio",v:r.toFixed(2),k:"gold"},{l:"Reading",v:r>=1.5?"Comfortable":r>=1?"Tight":"Short",k:r>=1.5?"green":r>=1?"":"coral"}]; }, bar:v=>50*v.slA/v.slL }, steps:[
    { t:"Your turn. Change the two numbers and watch the ratio. Below 1, the bills are bigger than the assets that pay them.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Current ratio: short-term safety","Debt-to-equity: how borrowed it is","ROE: the return on owners' money"] }, steps:[
    { t:"Three ratios cover safety, borrowing and profitability.", v:3 },
    { t:"And always compare a ratio with something.", v:3 } ]}
]},

"6-1": { scenes:[
  { h:"Cash stuck in the day-to-day", viz:"trio", p:{ items:[{e:"📦",t:"Inventory",s:"Stock on the shelf"},{e:"🕒",t:"Receivables",s:"Bills customers owe"},{e:"🤝",t:"Payables",s:"Bills you owe"}] }, steps:[
    { t:"{Working capital} is money tied up in day-to-day trading.", v:3 },
    { t:"Cash sits in stock, and in unpaid customer bills. Paying suppliers later gives some of it back.", v:3 } ]},
  { h:"Net working capital", viz:"formula", p:{ f:"NWC = Current assets − Current liabilities", sub:["$390k","−","$230k","=","$160k"] }, steps:[
    { t:"{Net working capital}, or NWC, is current assets minus current liabilities." },
    { t:"For Brewline that is $390,000 minus $230,000: $160,000." } ]},
  { h:"The operating version", viz:"rows", p:{ rows:[{l:"Inventory",v:"$140k",s:1},{l:"Receivables",v:"+$100k",s:1},{l:"Payables",v:"−$230k",s:2,k:"coral"},{l:"Operating NWC",v:"$10k",s:3,k:"gold"}] }, steps:[
    { t:"Analysts often strip out cash and debt. That leaves inventory plus receivables." },
    { t:"Minus payables." },
    { t:"Brewline's operating NWC is just $10,000. Coffee shops are paid at the till, and pay their suppliers later." } ]},
  { h:"Growth absorbs cash", viz:"count", p:{ e:"📦", label:"Brewline's operating NWC", from:0, to:10, unit:"$k", badge:"+$10k", a:"Last year", b:"This year", tag:"$10k of cash absorbed" }, steps:[
    { t:"Last year it was zero. This year it is $10,000.", v:2 },
    { t:"So $10,000 of cash was absorbed. Growing working capital soaks up cash. Shrinking it releases cash.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Working capital: cash tied up in trading","Inventory + receivables − payables","Growing it absorbs cash"] }, steps:[
    { t:"Working capital is cash stuck in the day-to-day.", v:2 },
    { t:"When it grows, it takes cash. When it shrinks, it gives cash back.", v:3 } ]}
]},

"6-2": { scenes:[
  { h:"Two profits", viz:"trio", p:{ rows:true, items:[{e:"🎯",t:"EBIT",s:"Earnings before interest and tax"},{e:"💧",t:"EBITDA",s:"Also before depreciation and amortisation"}] }, steps:[
    { t:"{EBIT} is earnings before interest and tax. It is operating profit: what the business earns before paying lenders and the taxman." },
    { t:"{EBITDA} also adds back depreciation and amortisation, the non-cash charges." } ]},
  { h:"Brewline's ladder", viz:"rows", p:{ rows:[{l:"EBITDA",v:"$600k",s:1,k:"green"},{l:"Depreciation and amortisation",v:"−$120k",s:2,k:"coral"},{l:"EBIT",v:"$480k",s:2,k:"gold"},{l:"Interest",v:"−$60k",s:3,k:"coral"},{l:"Profit before tax",v:"$420k",s:3}] }, steps:[
    { t:"Brewline's EBITDA is $600,000." },
    { t:"Take off $120,000 of depreciation and amortisation, and you have EBIT: $480,000." },
    { t:"Take off $60,000 of interest, and you have profit before tax: $420,000." } ]},
  { h:"Climbing back up", viz:"formula", p:{ f:"EBITDA = EBIT + Depreciation + Amortisation", sub:["$700k","+","$150k","+","$50k","=","$900k"] }, steps:[
    { t:"You can also climb the other way. Start with EBIT, and add the non-cash charges back." },
    { t:"EBIT of $700,000, plus $150,000 and $50,000, gives EBITDA of $900,000." } ]},
  { h:"Which one to trust", viz:"trio", p:{ rows:true, items:[{e:"💧",t:"EBITDA",s:"A rough guide to cash from operations"},{e:"🎯",t:"EBIT",s:"Closer to true profit"}] }, steps:[
    { t:"EBITDA is a rough guide to the cash the operations generate." },
    { t:"But assets wear out and must be replaced. So EBIT is closer to true profit." } ]},
  { h:"The short version", viz:"recap", p:{ points:["EBIT: operating profit","EBITDA: EBIT plus the non-cash charges","EBITDA is never the smaller one"] }, steps:[
    { t:"EBIT is profit before financing and tax.", v:1 },
    { t:"EBITDA goes one step further, and ignores the accounting charges too.", v:3 } ]}
]},

"6-3": { scenes:[
  { h:"An asset or a bill?", viz:"trio", p:{ items:[{e:"🏗️",t:"Capex",s:"Buys things that last for years"},{e:"🧾",t:"Opex",s:"Day-to-day running costs"}] }, steps:[
    { t:"{Capital expenditure}, or capex, buys assets that last for years: shop fit-outs, machines, buildings." },
    { t:"{Operating expenditure}, or opex, is the day-to-day cost of running things: wages, rent, marketing." } ]},
  { h:"Brewline's spending", viz:"race", p:{ max:840, unit:"$k", rows:[{l:"Opex: wages, rent, marketing",v:840,s:1,k:"gold"},{l:"Capex: fitting out new shops",v:260,s:2}] }, steps:[
    { t:"Brewline spends $840,000 a year on opex." },
    { t:"And $260,000 on fitting out new shops. That is capex." } ]},
  { h:"They hit profit differently", viz:"rows", p:{ rows:[{l:"Opex: off this year's profit",v:"−$840k",s:1,k:"coral"},{l:"Capex: out of this year's cash",v:"−$260k",s:2},{l:"Depreciation: off this year's profit",v:"−$120k",s:3,k:"coral"}] }, steps:[
    { t:"Opex reduces profit immediately." },
    { t:"Capex leaves the bank account now, but it does not go straight to the income statement." },
    { t:"It reaches profit slowly, as depreciation. This year, that is $120,000." } ]},
  { h:"Which is which?", viz:"trio", p:{ rows:true, items:[{e:"☕",t:"Espresso machine",s:"Capex: lasts for years"},{e:"🧑‍🍳",t:"Baristas' wages",s:"Opex: used up as paid"},{e:"📣",t:"A marketing campaign",s:"Opex"}] }, steps:[
    { t:"A new espresso machine lasts for years, so it is capex.", v:1 },
    { t:"Wages and marketing are used up as they are paid for. They are opex.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Capex: long-lived assets","Opex: running costs","Capex reaches profit through depreciation"] }, steps:[
    { t:"Buy an asset, or pay a bill: it matters which.", v:2 },
    { t:"Opex hits profit now. Capex hits it slowly.", v:3 } ]}
]},

"6-4": { scenes:[
  { h:"A machine that lasts five years", viz:"rows", p:{ rows:[{l:"Espresso machine",v:"$20k",s:1},{l:"Useful life",v:"5 years",s:1},{l:"Depreciation each year",v:"$4k",s:2,k:"gold"}] }, steps:[
    { t:"Brewline buys a $20,000 espresso machine that will last five years. Charging it all to one year's profit would be misleading." },
    { t:"{Depreciation|Depreciation and amortisation} spreads the cost over its useful life: $4,000 a year." } ]},
  { h:"Five equal slices", viz:"mix", p:{ t:"$20k machine, five years", segs:[{l:"Year 1",v:20,t:"$4k"},{l:"Year 2",v:20,t:"$4k"},{l:"Year 3",v:20,t:"$4k"},{l:"Year 4",v:20,t:"$4k"},{l:"Year 5",v:20,t:"$4k"}] }, steps:[
    { t:"Each year takes an equal slice. This is called straight-line depreciation." },
    { t:"After five years, the whole cost has passed through the income statement." } ]},
  { h:"Things you cannot touch", viz:"trio", p:{ items:[{e:"🏗️",t:"Depreciation",s:"Physical: machines, shops"},{e:"💡",t:"Amortisation",s:"Intangible: software, brands"}] }, steps:[
    { t:"Depreciation is for physical assets." },
    { t:"{Amortisation|Depreciation and amortisation} does the same job for intangible assets, such as software or a brand." } ]},
  { h:"No cash leaves", viz:"rows", p:{ rows:[{l:"Depreciation this year",v:"$120k",s:1},{l:"Effect on profit",v:"−$120k",s:2,k:"coral"},{l:"Effect on cash",v:"$0",s:3,k:"gold"}] }, steps:[
    { t:"Brewline's shops and equipment depreciate by $120,000 a year." },
    { t:"Profit falls by $120,000." },
    { t:"But no cash leaves. The cash went out earlier, as capex, when the shops were fitted." } ]},
  { h:"Your turn: spread a cost", viz:"play", p:{ sl:[{id:"slC",l:"Cost of the asset",min:5,max:200,val:50,step:5,pre:"$",suf:"k"},{id:"slY",l:"Useful life",min:1,max:20,val:5,suf:" years"}],
      out:v=>[{l:"Charged each year",v:"$"+(v.slC/v.slY).toFixed(1)+"k",k:"gold"},{l:"Share each year",v:(100/v.slY).toFixed(0)+"%"}], bar:v=>100/v.slY }, steps:[
    { t:"Your turn. Pick a cost and a useful life, and see the yearly charge.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Spread the cost over the asset's life","Depreciation: physical. Amortisation: intangible","Non-cash: it cuts profit, not cash"] }, steps:[
    { t:"Depreciation and amortisation spread a cost over the years an asset works.", v:2 },
    { t:"They reduce profit, but no cash moves.", v:3 } ]}
]},

"6-5": { scenes:[
  { h:"The cash that is actually free", viz:"formula", p:{ f:"Free cash flow = Operating cash flow − Capital expenditure", sub:["$425k","−","$260k","=","$165k"] }, steps:[
    { t:"{Free cash flow}, or FCF, is the cash a business generates after paying for its operations, and for the investment it needs to keep running." },
    { t:"Brewline: $425,000 of operating cash flow, minus $260,000 of capex, leaves $165,000." } ]},
  { h:"Free for what?", viz:"trio", p:{ items:[{e:"🏦",t:"Repay lenders",s:"Pay down debt"},{e:"💸",t:"Pay dividends",s:"Reward owners"},{e:"🐷",t:"Build up cash",s:"Keep a cushion"}] }, steps:[
    { t:"Free cash flow is what is left to repay lenders, pay dividends, or build up cash.", v:3 },
    { t:"It is the money a business can hand out without shrinking.", v:3 } ]},
  { h:"Where Brewline's went", viz:"rows", p:{ rows:[{l:"Free cash flow",v:"+$165k",s:1,k:"green"},{l:"Loan repayment",v:"−$100k",s:2,k:"coral"},{l:"Dividends",v:"−$100k",s:2,k:"coral"},{l:"Change in cash",v:"−$35k",s:3,k:"gold"}] }, steps:[
    { t:"Brewline generated $165,000 of free cash flow." },
    { t:"It repaid $100,000 of its loan, and paid $100,000 in dividends." },
    { t:"That is $35,000 more than it generated, so its cash fell by $35,000." } ]},
  { h:"Harder to fake", viz:"choice", p:{ a:{s:"Can be dressed up",t:"Profit"}, b:{s:"Harder to fake",t:"Cash flow"}, pick:1 }, steps:[
    { t:"Profit depends on accounting choices. Cash either arrived, or it did not." },
    { t:"That is why valuation leans on free cash flow." } ]},
  { h:"The short version", viz:"recap", p:{ points:["FCF = operating cash flow − capex","It pays lenders and owners","Valuation is built on it"] }, steps:[
    { t:"Free cash flow is the cash left after running and maintaining the business.", v:2 },
    { t:"It is the number that valuation is built on.", v:3 } ]}
]},

"6-6": { scenes:[
  { h:"Start with net debt", viz:"formula", p:{ f:"Net debt = Borrowings − Cash", sub:["$500k","−","$150k","=","$350k"] }, steps:[
    { t:"{Leverage}, also called gearing, is how much debt a company uses. Start with {net debt}: borrowings minus cash." },
    { t:"Brewline has a $500,000 loan and $150,000 of cash. Net debt: $350,000." } ]},
  { h:"Years of earnings", viz:"formula", p:{ f:"Leverage = Net debt ÷ EBITDA", sub:["$350k","÷","$600k","=","0.6×"] }, steps:[
    { t:"A common measure is net debt divided by EBITDA. Roughly, how many years of earnings it would take to repay the debt." },
    { t:"For Brewline it is 0.6 times. Very light." } ]},
  { h:"Can it pay the interest?", viz:"formula", p:{ f:"Interest cover = EBIT ÷ Interest", sub:["$480k","÷","$60k","=","8×"] }, steps:[
    { t:"{Interest cover} is EBIT divided by interest." },
    { t:"Brewline's earnings cover its interest eight times over." } ]},
  { h:"Good times and bad", viz:"rows", p:{ rows:[{l:"Business up 20%, no debt",v:"+20%",s:1,k:"green"},{l:"Business up 20%, half debt",v:"+40%",s:1,k:"green"},{l:"Business down 20%, no debt",v:"−20%",s:2,k:"coral"},{l:"Business down 20%, half debt",v:"−40%",s:2,k:"coral"}] }, steps:[
    { t:"Leverage amplifies everything. Fund half a business with debt, and a 20% rise in its value becomes a 40% gain for the owners." },
    { t:"But a 20% fall becomes a 40% loss. The debt still has to be repaid in full." } ]},
  { h:"Your turn: turn up the debt", viz:"play", p:{ sl:[{id:"slD",l:"Funded by debt",min:0,max:90,val:50,step:5,suf:"%"},{id:"slC",l:"Change in the business's value",min:-50,max:50,val:20,step:5,suf:"%"}],
      out:v=>{ const o=Math.max(-100,v.slC/(1-v.slD/100)); return [{l:"The business",v:(v.slC<0?"−":"+")+Math.abs(v.slC)+"%"},{l:"The owners",v:(o<0?"−":"+")+Math.abs(Math.round(o))+"%",k:o<0?"coral":"green"}]; }, bar:v=>50+Math.max(-100,v.slC/(1-v.slD/100))/4 }, steps:[
    { t:"Your turn. Add more debt, then move the value of the business up and down. Watch what happens to the owners.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Net debt = borrowings − cash","Net debt ÷ EBITDA, and interest cover","More debt: bigger gains, bigger losses"] }, steps:[
    { t:"Leverage is measured against earnings: how many years to repay, and how easily the interest is covered.", v:2 },
    { t:"More of it boosts returns in good times, and magnifies losses in bad times.", v:3 } ]}
]},

"6-7": { scenes:[
  { h:"A house and its mortgage", viz:"bal", p:{ l:[{l:"The house",t:"$300,000",v:300}], lt:"Whole value", r:[{l:"Mortgage",t:"$200,000",v:200,k:"blue"},{l:"Your share",t:"$100,000",v:100,k:"gold",s:2}], rt:"Who it belongs to" }, steps:[
    { t:"Think of a house worth $300,000, with a $200,000 mortgage on it." },
    { t:"The house is worth $300,000. But your share of it is $100,000." } ]},
  { h:"The same for a company", viz:"bal", p:{ l:[{l:"Enterprise value",t:"$3,350k",v:3350,s:2}], lt:"The whole business", r:[{l:"Net debt",t:"$350k",v:350,k:"blue",s:2},{l:"Equity value",t:"$3,000k",v:3000,k:"gold"}], rt:"Who it belongs to", es:2 }, steps:[
    { t:"{Equity value} is what the shareholders' slice is worth. For a listed company, that is its {market capitalisation}." },
    { t:"{Enterprise value}, or EV, is the value of the whole business to all its funders: equity value plus net debt." } ]},
  { h:"Brewline's price tag", viz:"formula", p:{ f:"EV = Equity value + Net debt", sub:["$3,000k","+","$350k","=","$3,350k"] }, steps:[
    { t:"Brewline's equity is valued at $3 million, and its net debt is $350,000." },
    { t:"So its enterprise value is $3.35 million. A buyer takes on the debt too, so EV is the real price tag." } ]},
  { h:"Match the right pair", viz:"trio", p:{ rows:true, items:[{e:"🏢",t:"Enterprise value",s:"Pair with EBIT or EBITDA: before interest"},{e:"👥",t:"Equity value",s:"Pair with net income: after interest"}] }, steps:[
    { t:"EV belongs to all the funders. So pair it with profit before interest: EBIT or EBITDA." },
    { t:"Equity value belongs to shareholders. So pair it with net income." } ]},
  { h:"A first multiple", viz:"formula", p:{ f:"EV multiple = Enterprise value ÷ EBITDA", sub:["$3,350k","÷","$600k","=","5.6×"] }, steps:[
    { t:"For example, Brewline's enterprise value divided by its EBITDA is about 5.6 times." },
    { t:"You will meet that multiple again in valuation." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Equity value: the shareholders' slice","EV = equity value + net debt","EV is the price of the whole business"] }, steps:[
    { t:"Equity value is the house minus the mortgage.", v:1 },
    { t:"Enterprise value is the whole house.", v:3 } ]}
]},

// ===== Capital Markets & Securities (units 7, 8 and 9) =====
"7-1": { scenes:[
  { h:"A slice of a company", viz:"formula", p:{ f:"Ownership = Your shares ÷ Total shares", sub:["10,000","÷","1,000,000","=","1%"] }, steps:[
    { t:"A {share} is a slice of ownership in a company." },
    { t:"Brewline has one million shares. Maya owns 10,000 of them, so she owns 1% of the business." } ]},
  { h:"What 1% gets you", viz:"trio", p:{ items:[{e:"💸",t:"Profits",s:"1% of any dividends"},{e:"🗳️",t:"A vote",s:"A say in big decisions"},{e:"🏢",t:"What is left",s:"1% after debts are paid"}] }, steps:[
    { t:"Own 1% of the shares, and you have a claim on 1% of the profits.", v:3 },
    { t:"And on 1% of whatever is left after the debts are paid.", v:3 } ]},
  { h:"Maya's dividend", viz:"rows", p:{ rows:[{l:"Brewline pays in dividends",v:"$100,000",s:1},{l:"Across 1,000,000 shares",v:"10¢ each",s:2},{l:"Maya's 10,000 shares",v:"$1,000",s:3,k:"gold"}] }, steps:[
    { t:"Brewline pays out $100,000 in dividends." },
    { t:"Spread over a million shares, that is 10 cents a share." },
    { t:"Maya's 10,000 shares earn her $1,000." } ]},
  { h:"Last in the queue", viz:"flow", p:{ nodes:[{e:"🏦",t:"Lenders and bondholders",d:"Paid first"},{e:"🧾",t:"Everyone else who is owed",d:"Paid next"},{e:"👥",t:"Shareholders",d:"Paid last",k:"gold"}] }, steps:[
    { t:"If a company fails, lenders are paid first.", v:1 },
    { t:"{Shareholders} rank last. That is why shares are riskier than bonds, but can grow far more.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["A share is a slice of ownership","A claim on profits, and on what is left","Last in the queue: more risk, more upside"] }, steps:[
    { t:"A share makes you a part-owner.", v:2 },
    { t:"Owners are paid last, so they take the most risk and get the most upside.", v:3 } ]}
]},

"7-2": { scenes:[
  { h:"The market's price tag", viz:"formula", p:{ f:"Market cap = Share price × Number of shares", sub:["$4.50","×","1,000,000","=","$4.5m"] }, steps:[
    { t:"{Market capitalisation}, or market cap, is the stock market's price tag for all of a company's equity." },
    { t:"Brewline has a million shares trading at $4.50. Its market cap is $4.5 million." } ]},
  { h:"The price moves, the cap moves", viz:"timeline", p:{ dir:"fwd", a:{s:"Share at $4.50",t:"$4.5m"}, b:{s:"Share at $5.00",t:"$5.0m"}, op:"+ 50¢ a share", cap:"Market cap follows the share price" }, steps:[
    { t:"It is what buying every single share would cost at today's price." },
    { t:"If the share price rises to $5, the market cap rises to $5 million." } ]},
  { h:"A high price is not a big company", viz:"tags", p:{ items:[{e:"🏢",l:"$100 a share, 1 million shares",v:"$100m"},{e:"🏭",l:"$1 a share, 1 billion shares",v:"$1bn"}], pick:1, note:"Ten times bigger" }, steps:[
    { t:"A higher share price does not mean a bigger company. Size is price times the number of shares." },
    { t:"A $1 share, with a billion shares in issue, beats a $100 share with a million." } ]},
  { h:"Sorting by size", viz:"meter", p:{ val:"Size", sub:"Sorted by market cap", segs:[{l:"Small-cap",k:"lime"},{l:"Mid-cap",k:"gold"},{l:"Large-cap",k:"green"}], at:84, ends:["Smaller","Bigger"] }, steps:[
    { t:"Small-cap, mid-cap and large-cap simply sort companies by market cap." },
    { t:"Large-caps are the household names. Small-caps are usually younger and riskier." } ]},
  { h:"Your turn: price a company", viz:"play", p:{ sl:[{id:"slP",l:"Share price",min:.5,max:100,val:3.25,step:.25,pre:"$"},{id:"slN",l:"Shares in issue",min:1,max:1000,val:2,suf:" million"}],
      out:v=>{ const m=v.slP*v.slN; return [{l:"Market cap",v:m>=1000?"$"+(m/1000).toFixed(2)+"bn":"$"+(m>=100?Math.round(m):m.toFixed(1))+"m",k:"gold"},{l:"Size",v:m>=10000?"Large-cap":m>=2000?"Mid-cap":"Small-cap"}]; } }, steps:[
    { t:"Your turn. Set a share price and a number of shares, and see the market cap.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Market cap = price × shares","The market's price tag for the equity","Size is what counts, not the share price"] }, steps:[
    { t:"Market cap is share price times the number of shares.", v:2 },
    { t:"It tells you how big a company is. The share price alone does not.", v:3 } ]}
]},

"7-3": { scenes:[
  { h:"Every market has two prices", viz:"trio", p:{ items:[{e:"🙋",t:"Bid: $4.48",s:"The most a buyer will pay"},{e:"🏷️",t:"Ask: $4.52",s:"The least a seller will take"}] }, steps:[
    { t:"Every market has two prices. The {bid} is the highest price a buyer will pay." },
    { t:"The {ask}, or offer, is the lowest price a seller will accept." } ]},
  { h:"The gap between them", viz:"formula", p:{ f:"Spread = Ask − Bid", sub:["$4.52","−","$4.48","=","4¢"] }, steps:[
    { t:"The gap between the two is the {spread}." },
    { t:"For Brewline it is 4 cents: about 0.9% of the share price." } ]},
  { h:"A cost you pay at once", viz:"rows", p:{ rows:[{l:"Buy at the ask",v:"$4.52",s:1},{l:"Sell straight away at the bid",v:"$4.48",s:2},{l:"Lost before any price move",v:"4¢",s:3,k:"gold"}] }, steps:[
    { t:"Buy a share at the ask: $4.52." },
    { t:"Sell it again immediately at the bid: $4.48." },
    { t:"You have lost 4 cents a share before the price has moved at all." } ]},
  { h:"Who gets it", viz:"pay", p:{ a:{e:"🧍",l:"You"}, b:{e:"🏦",l:"Market maker"}, amt:"The spread", tag:"Their fee for always being there" }, steps:[
    { t:"The spread goes to {market makers}: dealers who stand ready to buy and sell at any time." },
    { t:"Busy shares have tiny spreads. Rarely traded shares have wide ones, so they cost more to trade." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Bid: what buyers pay. Ask: what sellers take","The spread is a trading cost","Busy shares, tiny spreads"] }, steps:[
    { t:"You buy at the ask, and sell at the bid.", v:1 },
    { t:"The spread in between is a cost of trading. The wider it is, the more you pay.", v:3 } ]}
]},

"7-4": { scenes:[
  { h:"Two ways to hand cash back", viz:"trio", p:{ items:[{e:"💸",t:"Dividend",s:"Cash paid on every share"},{e:"🔁",t:"Buyback",s:"The company buys its own shares"}] }, steps:[
    { t:"Companies return cash to shareholders in two ways. A {dividend|Dividends} is cash paid on every share." },
    { t:"A {buyback} is the company buying its own shares and cancelling them." } ]},
  { h:"Dividend yield", viz:"formula", p:{ f:"Dividend yield = Annual dividend ÷ Share price", sub:["$2","÷","$50","=","4%"] }, steps:[
    { t:"The {dividend yield} is the annual dividend divided by the share price." },
    { t:"A $50 share that pays $2 a year yields 4%." } ]},
  { h:"Fewer shares, bigger slices", viz:"rows", p:{ rows:[{l:"Shares before",v:"100m",s:1},{l:"Bought back and cancelled",v:"−5m",s:2,k:"coral"},{l:"Shares after",v:"95m",s:2},{l:"Earnings per share",v:"≈ +5%",s:3,k:"gold"}] }, steps:[
    { t:"Say a company has 100 million shares." },
    { t:"It buys back 5% of them." },
    { t:"The same profit is now split across fewer shares, so earnings per share rise by about 5%." } ]},
  { h:"No free lunch", viz:"trio", p:{ rows:true, items:[{e:"💵",t:"Both use up cash",s:"Dividends and buybacks alike"},{e:"⚖️",t:"Neither creates value",s:"They only hand it over"},{e:"🌱",t:"Growth companies",s:"Often pay nothing, and reinvest"}] }, steps:[
    { t:"Both reduce the company's cash. Neither creates value by itself.", v:2 },
    { t:"Growth companies often pay nothing at all. They reinvest the money instead.", v:3 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Dividend: cash per share","Buyback: fewer shares, bigger slices","Yield = dividend ÷ price"] }, steps:[
    { t:"A dividend puts cash in your hand.", v:1 },
    { t:"A buyback leaves you owning a bigger slice of the company.", v:3 } ]}
]},

"7-5": { scenes:[
  { h:"How many years of profit?", viz:"formula", p:{ f:"PE ratio = Share price ÷ Earnings per share", sub:["$60","÷","$4","=","15×"] }, steps:[
    { t:"A multiple compares a price with a measure of earnings. The {P/E ratio} is the share price divided by earnings per share." },
    { t:"A $60 share that earns $4 is on a P/E of 15. You are paying for 15 years of today's profit." } ]},
  { h:"Brewline's P/E", viz:"formula", p:{ f:"PE ratio = Equity value ÷ Net income", sub:["$3,000k","÷","$315k","=","9.5×"] }, steps:[
    { t:"You can do the same sum for a whole company: equity value divided by net income." },
    { t:"For Brewline, that is about 9.5 times." } ]},
  { h:"A multiple that ignores debt", viz:"formula", p:{ f:"EV multiple = Enterprise value ÷ EBITDA", sub:["$3,350k","÷","$600k","=","5.6×"] }, steps:[
    { t:"{EV/EBITDA} is enterprise value divided by EBITDA. It ignores how a company is financed, so it compares companies with different debt levels more fairly." },
    { t:"Brewline is on about 5.6 times." } ]},
  { h:"Cheap or expensive?", viz:"tags", p:{ items:[{e:"☕",l:"Brewline",v:"5.6×"},{e:"🏬",l:"A listed rival",v:"12×"}], pick:1, note:"Pricier" }, steps:[
    { t:"A listed rival trades on 12 times EBITDA." },
    { t:"It looks pricier than Brewline. Either it is expected to grow faster, or it is over-priced. A high multiple can mean either." } ]},
  { h:"The short version", viz:"recap", p:{ points:["P/E: price ÷ earnings","EV/EBITDA: ignores financing","High multiple: growth expected, or over-priced"] }, steps:[
    { t:"A multiple tells you how many years of earnings you are paying for.", v:2 },
    { t:"A high one is a sign of expected growth, or of a price that has run too far.", v:3 } ]}
]},

"7-6": { scenes:[
  { h:"One number for a whole market", viz:"flow", p:{ dir:"row", nodes:[{e:"🏢",t:"Many shares",s:1},{e:"🧺",t:"One basket",s:1},{e:"🔢",t:"One number",k:"gold",s:1}] }, steps:[
    { t:"An {index} is a basket of shares combined into one number, so you can see how a whole market moved." },
    { t:"The S&P 500 covers 500 large American companies. The FTSE 100 covers the 100 largest listed in the UK." } ]},
  { h:"Bigger companies count for more", viz:"mix", p:{ t:"Weights in a typical index", segs:[{l:"The largest company",v:30},{l:"The second largest",v:20},{l:"The third",v:12},{l:"All the others",v:38,k:"soft"}] }, steps:[
    { t:"Most indices are weighted by market capitalisation." },
    { t:"So the biggest companies move the number the most." } ]},
  { h:"Reading a move", viz:"formula", p:{ f:"Change = (New level − Old level) ÷ Old level", sub:["150","÷","7,500","=","2%"] }, steps:[
    { t:"Index moves are read as percentages." },
    { t:"From 7,500 to 7,650 is a rise of 150 points, or 2%. On average, the companies in it gained 2%." } ]},
  { h:"The yardstick", viz:"race", p:{ max:2, unit:"%", rows:[{l:"The index",v:2,s:1},{l:"Ola's fund",v:1,s:2,k:"gold"}], cap:"Return over the same period" }, steps:[
    { t:"An index is also the yardstick, or {benchmark}, that funds are judged against." },
    { t:"If the index rose 2% and Ola's fund rose only 1%, her fund underperformed." } ]},
  { h:"The short version", viz:"recap", p:{ points:["An index: one number for a market","The biggest companies move it most","It is the benchmark funds are judged by"] }, steps:[
    { t:"An index sums up a market in one number.", v:2 },
    { t:"It is what funds are measured against, and what index funds copy.", v:3 } ]}
]},

"7-7": { scenes:[
  { h:"Going public", viz:"flow", p:{ dir:"row", nodes:[{e:"🔒",t:"Private",d:"Owned by a few"},{e:"🔔",t:"IPO",d:"First sale to the public",k:"gold"},{e:"📈",t:"Listed",d:"Trades on an exchange"}] }, steps:[
    { t:"An {IPO}, or initial public offering, is a company's first sale of shares to the public.", v:2 },
    { t:"After it, the shares trade on a stock exchange.", v:3 } ]},
  { h:"Who does what", viz:"trio", p:{ rows:true, items:[{e:"🏢",t:"The company",s:"Raises money"},{e:"🏦",t:"Investment banks",s:"Set the price, find buyers, underwrite"},{e:"🧍",t:"Investors",s:"Buy the new shares"}] }, steps:[
    { t:"The company, or its early owners, raises money.", v:1 },
    { t:"Investment banks set the price, find the buyers and underwrite the deal.", v:3 } ]},
  { h:"Brewline floats", viz:"rows", p:{ rows:[{l:"Shares sold: 20%",v:"600,000",s:1},{l:"Price per share",v:"$5",s:1},{l:"Money raised",v:"$3m",s:2,k:"gold"},{l:"The founders' 80%",v:"$12m",s:3,k:"green"}] }, steps:[
    { t:"Brewline floats 20% of its shares: 600,000 of them, at $5 each." },
    { t:"That raises $3 million for new stores." },
    { t:"The founders keep the other 80%, now worth $12 million at the IPO price." } ]},
  { h:"Day one", viz:"trio", p:{ rows:true, items:[{e:"📈",t:"Jumps on day one",s:"Probably priced too low"},{e:"📉",t:"Falls on day one",s:"Probably priced too high"}] }, steps:[
    { t:"A share that jumps on its first day suggests the IPO was priced too low." },
    { t:"One that falls suggests the opposite." } ]},
  { h:"The trade-off", viz:"trio", p:{ items:[{e:"✅",t:"What you gain",s:"Capital, and shares that trade"},{e:"🔍",t:"What it costs",s:"Disclosure and scrutiny"}] }, steps:[
    { t:"Being listed brings capital, and a share that can be bought and sold." },
    { t:"It also brings disclosure rules, and constant scrutiny." } ]},
  { h:"The short version", viz:"recap", p:{ points:["IPO: first sale of shares to the public","Banks price it and find the buyers","Listing brings capital, and scrutiny"] }, steps:[
    { t:"An IPO is the day a company goes public.", v:2 },
    { t:"It raises money, and opens the company up to everyone's judgement.", v:3 } ]}
]},

"8-1": { scenes:[
  { h:"A loan in tradeable pieces", viz:"pay", p:{ a:{e:"🧍",l:"You"}, b:{e:"🏛️",l:"Borrower"}, amt:"$1,000", back:"+ interest", tag:"A bond is a loan you can trade" }, steps:[
    { t:"A {bond} is a loan you make to a government or a company, sliced into pieces that can be traded." },
    { t:"You lend the money. They pay you interest, and repay you at the end." } ]},
  { h:"Three numbers on every bond", viz:"trio", p:{ items:[{e:"💵",t:"Face value",s:"$1,000, repaid at the end"},{e:"🎟️",t:"Coupon",s:"5%, paid every year"},{e:"📅",t:"Maturity",s:"10 years, when it is repaid"}] }, steps:[
    { t:"{Face value}, or par, is the amount repaid at the end." },
    { t:"The {coupon} is the fixed interest paid each year, as a percentage of face value." },
    { t:"{Maturity} is the date the loan is repaid." } ]},
  { h:"A Brewline bond", viz:"rows", p:{ rows:[{l:"Coupon each year",v:"$50",s:1},{l:"Ten years of coupons",v:"$500",s:2},{l:"Face value back at the end",v:"$1,000",s:2},{l:"Total received",v:"$1,500",s:3,k:"gold"}] }, steps:[
    { t:"A Brewline bond has a face value of $1,000, a 5% coupon and ten years to maturity. It pays $50 a year." },
    { t:"Over ten years that is $500 of coupons, plus your $1,000 back." },
    { t:"$1,500 in total." } ]},
  { h:"Safer than shares", viz:"flow", p:{ nodes:[{e:"🏦",t:"Bondholders",d:"Paid first",k:"green"},{e:"👥",t:"Shareholders",d:"Paid last"}] }, steps:[
    { t:"If the company fails, bondholders are paid before shareholders." },
    { t:"That makes bonds safer than shares, with a lower expected return." } ]},
  { h:"The short version", viz:"recap", p:{ points:["A bond is a tradeable loan","Face value, coupon, maturity","Bondholders are paid before shareholders"] }, steps:[
    { t:"A bond is a loan with three numbers: face value, coupon and maturity.", v:2 },
    { t:"Lenders rank ahead of owners, so bonds are the safer of the two.", v:3 } ]}
]},

"8-2": { scenes:[
  { h:"Fixed coupon, moving price", viz:"formula", p:{ f:"Current yield = Coupon ÷ Price", sub:["$50","÷","$1,000","=","5%"] }, steps:[
    { t:"A bond's coupon is fixed. But its price can move. The {current yield} is the coupon divided by the price." },
    { t:"$50 a year, on a bond priced at $1,000, is a yield of 5%." } ]},
  { h:"When rates rise", viz:"count", p:{ e:"📉", label:"Price of the old 5% bond", from:1000, to:800, unit:"$", badge:"Yield 6.25%", a:"Before", b:"After", k:"coral" }, steps:[
    { t:"Now new bonds start paying 6.25%. Nobody wants your old 5% bond at full price." },
    { t:"Its price falls to $800. At that price, $50 a year is a yield of 6.25%." } ]},
  { h:"When rates fall", viz:"count", p:{ e:"📈", label:"Price of the old 5% bond", from:1000, to:1250, unit:"$", badge:"Yield 4%", a:"Before", b:"After" }, steps:[
    { t:"It works the other way too. If new bonds pay only 4%, your 5% bond looks generous." },
    { t:"Buyers bid its price up to $1,250." } ]},
  { h:"A seesaw", viz:"chart", p:{ yl:"Price of the bond", xl:["Yields low","Yields high"], series:[{pts:curve(y=>5000/y,3.6,7.5,30),s:1}], marks:[{x:4,y:1250,l:"$1,250",s:2,pos:"right"},{x:5,y:1000,l:"$1,000",s:1,pos:"right"},{x:6.25,y:800,l:"$800",s:2,pos:"right"}] }, steps:[
    { t:"Price and yield sit on a seesaw." },
    { t:"When yields go up, prices come down. When yields come down, prices go up." } ]},
  { h:"Your turn: move the market", viz:"play", p:{ sl:[{id:"slY",l:"Yield on new bonds",min:1,max:12,val:5,step:.25,suf:"%"}],
      out:v=>{ const p=5000/v.slY; return [{l:"Old 5% bond is worth",v:usd(p),k:p<1000?"coral":"green"},{l:"Against $1,000",v:(p>=1000?"+":"−")+Math.abs(Math.round(p/10-100))+"%"}]; }, bar:v=>50*(5000/v.slY)/1000 }, steps:[
    { t:"Your turn. Move the yield on new bonds, and watch the price of the old 5% bond.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["The coupon is fixed, the price moves","Yield = coupon ÷ price","Yields up, prices down"] }, steps:[
    { t:"The coupon never changes, so the price has to.", v:2 },
    { t:"Yields up, prices down. Yields down, prices up.", v:3 } ]}
]},

"8-3": { scenes:[
  { h:"The whole return", viz:"trio", p:{ items:[{e:"🎟️",t:"Coupons",s:"The interest you collect"},{e:"↔️",t:"Price change",s:"From today's price to face value"}] }, steps:[
    { t:"{Yield to maturity}, or YTM, is your total yearly return if you buy a bond today and hold it until it is repaid." },
    { t:"It counts the coupons, and also the gain or loss between today's price and face value." } ]},
  { h:"A one-year example", viz:"rows", p:{ rows:[{l:"Pay today",v:"$950",s:1},{l:"Coupon in a year",v:"$50",s:2},{l:"Face value in a year",v:"$1,000",s:2},{l:"Yield to maturity",v:"≈ 10.5%",s:3,k:"gold"}] }, steps:[
    { t:"A one-year bond with a 5% coupon trades at $950." },
    { t:"In a year you receive $1,050: the $50 coupon, and the $1,000 face value." },
    { t:"$1,050 divided by $950, minus 1, is about 10.5%. Far above the coupon." } ]},
  { h:"Discount or premium", viz:"trio", p:{ rows:true, items:[{e:"⬇️",t:"Bought at a discount",s:"Below face value: YTM beats the coupon"},{e:"⬆️",t:"Bought at a premium",s:"Above face value: YTM falls short"}] }, steps:[
    { t:"Buy below face value, at a {discount|bond discount}, and the YTM beats the coupon." },
    { t:"Buy above it, at a {premium|bond premium}, and the YTM falls short of the coupon." } ]},
  { h:"Your turn: change the price", viz:"play", p:{ sl:[{id:"slP",l:"Price you pay today",min:900,max:1100,val:960,step:5,pre:"$"}],
      out:v=>{ const y=100*(1050/v.slP-1); return [{l:"You get in a year",v:"$1,050"},{l:"Yield to maturity",v:y.toFixed(1)+"%",k:y>=5?"green":"coral"}]; }, bar:v=>10*(1050/v.slP-1)*100/2 }, steps:[
    { t:"Your turn. This one-year bond pays $1,050 at the end. Change the price you pay, and watch the yield.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["YTM: coupons plus price change","Discount: YTM above the coupon","It assumes you hold to maturity"] }, steps:[
    { t:"YTM is the whole return: coupons and price change together.", v:2 },
    { t:"It assumes you hold the bond to maturity. Sell early, and your return depends on the price that day.", v:3 } ]}
]},

"8-4": { scenes:[
  { h:"How sensitive is the price?", viz:"rows", p:{ rows:[{l:"Duration",v:"7",s:1},{l:"Yields rise by",v:"1 point",s:2},{l:"Price falls by about",v:"7%",s:2,k:"gold"}] }, steps:[
    { t:"{Duration} measures how sensitive a bond's price is to interest rates." },
    { t:"Roughly, it is the percentage the price moves for a one point change in yields. A bond with a duration of 7 falls about 7% if yields rise by one point." } ]},
  { h:"Same move, different damage", viz:"race", p:{ max:14, unit:"%", rows:[{l:"2-year bond, duration 2",v:2,s:1},{l:"20-year bond, duration 14",v:14,s:2,k:"coral"}], cap:"Loss when yields rise from 4% to 5%" }, steps:[
    { t:"Yields rise from 4% to 5%. A 2-year government bond loses about 2%." },
    { t:"A 20-year bond loses about 14%. Same rate move, very different damage." } ]},
  { h:"Why longer bonds swing harder", viz:"trio", p:{ rows:true, items:[{e:"⏳",t:"Longer maturity",s:"More of the money arrives later"},{e:"🎟️",t:"Lower coupon",s:"Less of it arrives early"}] }, steps:[
    { t:"A longer maturity means a higher duration, because more of the money arrives later." },
    { t:"A lower coupon raises it too." } ]},
  { h:"Your turn: shock a bond", viz:"play", p:{ sl:[{id:"slD",l:"Duration",min:1,max:20,val:6},{id:"slC",l:"Change in yields, in points",min:-3,max:3,val:1,step:.25}],
      out:v=>{ const c=-v.slD*v.slC; return [{l:"Price change, roughly",v:(c<0?"−":"+")+Math.abs(c).toFixed(1)+"%",k:c<0?"coral":"green"}]; }, bar:v=>50-v.slD*v.slC*50/60 }, steps:[
    { t:"Your turn. Pick a duration, then push yields up or down.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Duration: sensitivity to interest rates","Price move ≈ duration × yield move","Longer bonds swing harder"] }, steps:[
    { t:"Duration is the key risk number for any bond.", v:2 },
    { t:"The longer the bond, the harder it swings when rates move.", v:3 } ]}
]},

"8-5": { scenes:[
  { h:"A grade for the borrower", viz:"meter", p:{ val:"BBB−", sub:"Lowest investment grade", segs:[{l:"AAA",k:"green"},{l:"AA",k:"green"},{l:"A",k:"lime"},{l:"BBB",k:"lime"},{l:"BB",k:"gold"},{l:"B",k:"coral"},{l:"CCC",k:"coral"}], at:55, ends:["Safest","Riskiest"] }, steps:[
    { t:"A {credit rating} grades a borrower's ability to repay. AAA is the safest.", say:"A credit rating grades a borrower's ability to repay. Triple A is the safest." },
    { t:"BBB− is the bottom of investment grade. Anything below it is called high yield, or junk.", say:"Triple B minus is the bottom of investment grade. Anything below it is called high yield, or junk." } ]},
  { h:"The price of risk", viz:"formula", p:{ f:"Credit spread = Corporate yield − Government yield", sub:["5.5%","−","4%","=","1.5 points"] }, steps:[
    { t:"The {credit spread} is the extra yield a bond pays over a safe government bond of the same maturity. It is the reward for taking the risk of default." },
    { t:"If a government bond yields 4% and a company's bond yields 5.5%, the spread is 1.5 points. That is also called 150 basis points." } ]},
  { h:"Weaker rating, wider spread", viz:"race", p:{ max:9, unit:"%", rows:[{l:"Government bond",v:4,s:1},{l:"BBB-rated company",v:5.5,s:2,k:"gold"},{l:"B-rated company",v:9,s:3,k:"coral"}], cap:"Yield on a 10-year bond" }, steps:[
    { t:"A 10-year government bond yields 4%." },
    { t:"A BBB-rated company pays 5.5%.", say:"A triple B rated company pays 5.5 percent." },
    { t:"A B-rated company might pay 9%: a spread of 500 basis points. Weaker rating, wider spread.", say:"A single B rated company might pay 9 percent: a spread of 500 basis points. Weaker rating, wider spread." } ]},
  { h:"In a crisis", viz:"chart", p:{ yl:"Credit spread over time", ymin:0, ymax:6.5, series:[{pts:[[0,1.5],[1,1.6],[2,1.5],[3,1.9],[4,4.6],[5,3.3],[6,2.3],[7,1.8]],k:"coral",s:1}], marks:[{x:4,y:4.6,l:"Crisis",k:"coral",s:1}] }, steps:[
    { t:"Spreads are not fixed. In a crisis they widen, as investors demand more for taking risk." },
    { t:"When calm returns, they narrow again." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Ratings grade the ability to repay","Spread: the extra yield for default risk","Weaker rating, wider spread"] }, steps:[
    { t:"A rating tells you how likely you are to get your money back.", v:1 },
    { t:"The spread is the price attached to that risk.", v:3 } ]}
]},

"8-6": { scenes:[
  { h:"Lend to the state, or to a company", viz:"trio", p:{ rows:true, items:[{e:"🏛️",t:"Government bond",s:"Can raise taxes to repay. Very low risk"},{e:"🏢",t:"Corporate bond",s:"A company can fail. Pays more"}] }, steps:[
    { t:"A {government bond} is a loan to a government. It can raise taxes to repay, so in major economies the risk of default is very low." },
    { t:"A {corporate bond} is a loan to a company. It pays a higher yield, because a company can fail." } ]},
  { h:"The baseline", viz:"formula", p:{ f:"Corporate yield = Government yield + Spread", sub:["4%","+","2 points","=","6%"] }, steps:[
    { t:"Government bond yields set the risk-free baseline for everything else." },
    { t:"A corporate bond pays that baseline, plus a spread. 4%, plus a 2 point spread, is 6%." } ]},
  { h:"In a downturn", viz:"chart", p:{ yl:"Bond prices in a downturn", series:[{pts:[[0,100],[1,101],[2,104],[3,107]],l:"Government bonds",s:1},{pts:[[0,100],[1,99],[2,95],[3,92]],k:"coral",l:"Corporate bonds",s:2}] }, steps:[
    { t:"In a downturn, investors run for safety, so government bonds tend to rise." },
    { t:"Corporate bonds tend to fall, as fears of default grow." } ]},
  { h:"Better together", viz:"trio", p:{ items:[{e:"⚓",t:"Government",s:"The safe anchor"},{e:"💰",t:"Corporate",s:"More income, more risk"}] }, steps:[
    { t:"Government bonds are the safe anchor. Corporate bonds add income, and risk." },
    { t:"A portfolio holding both is steadier than either alone. Just remember that both lose value when interest rates rise." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Government: safest, sets the baseline","Corporate: higher yield, can default","Hold both for balance"] }, steps:[
    { t:"Government bonds are the baseline. Corporate bonds pay extra for extra risk.", v:2 },
    { t:"Together they make a steadier portfolio.", v:3 } ]}
]},

"8-7": { scenes:[
  { h:"Every maturity on one line", viz:"chart", p:{ yl:"Yield", xl:["3 months","30 years"], ymin:2, ymax:5, series:[{pts:curve(x=>2.6+2*(1-Math.exp(-x/6)),.25,30,30),s:1}] }, steps:[
    { t:"The {yield curve} plots government bond yields against maturity, from three months out to thirty years." },
    { t:"Normally it slopes upwards. Lenders want more for locking their money away for longer." } ]},
  { h:"Three shapes", viz:"chart", p:{ yl:"Yield", xl:["Short","Long"], ymin:2, ymax:5.2, series:[{pts:curve(x=>2.6+2*(1-Math.exp(-x/6)),.25,30,30),l:"Normal",s:1},{pts:[[.25,4.1],[30,4.2]],k:"gold",l:"Flat",s:2},{pts:curve(x=>3.7+1.2*Math.exp(-x/5),.25,30,30),k:"coral",l:"Inverted",s:3}] }, steps:[
    { t:"That upward slope is the normal shape." },
    { t:"The curve flattens when short-term rates rise." },
    { t:"And it inverts, with short yields above long ones, when markets expect rates to be cut." } ]},
  { h:"Reading an inversion", viz:"rows", p:{ rows:[{l:"2-year yield",v:"4.5%",s:1},{l:"10-year yield",v:"4.0%",s:1},{l:"Slope: 10-year minus 2-year",v:"−0.5 points",s:2,k:"gold"}] }, steps:[
    { t:"Say the 2-year yield is 4.5%, and the 10-year yield is 4%." },
    { t:"The slope is negative, so the curve is inverted. Markets expect rate cuts, often because a recession is coming." },
    { t:"An inverted curve has come before most recent recessions.", v:2 } ]},
  { h:"Why banks care", viz:"flow", p:{ dir:"row", nodes:[{e:"🏦",t:"Borrow short",d:"Pay short rates",s:1},{e:"🏠",t:"Lend long",d:"Earn long rates",s:1},{e:"💰",t:"Keep the gap",d:"Their profit",k:"gold",s:1}] }, steps:[
    { t:"Banks borrow short and lend long, and keep the gap between the two rates." },
    { t:"So a steep curve fattens their profits. A flat or inverted one squeezes them." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Yields plotted against maturity","Normally it slopes up","Inverted: rate cuts, and often recession, expected"] }, steps:[
    { t:"The yield curve shows the rate for every length of loan, on one line.", v:2 },
    { t:"Its shape tells you what markets expect to happen next.", v:3 } ]}
]},

"9-1": { scenes:[
  { h:"A promise about a price", viz:"flow", p:{ dir:"row", nodes:[{e:"🫘",t:"Underlying",d:"Coffee beans",s:1},{e:"📜",t:"Derivative",d:"A promise about their price",k:"gold",s:1}] }, steps:[
    { t:"A {derivative} is a contract whose value depends on something else: a share, a commodity, an interest rate or a currency." },
    { t:"That something is called the {underlying}. You do not own it. You own a promise about its price." } ]},
  { h:"The roaster's deal, per tonne", viz:"rows", p:{ rows:[{l:"Agreed price, six months ahead",v:"$3,000",s:1},{l:"Market price on the day",v:"$3,500",s:2},{l:"What the contract is worth",v:"$500",s:3,k:"gold"}] }, steps:[
    { t:"A coffee roaster agrees today to buy beans in six months, at $3,000 a tonne." },
    { t:"Six months on, beans cost $3,500." },
    { t:"The roaster still pays $3,000. So the contract is worth $500 a tonne." } ]},
  { h:"Two reasons to use one", viz:"trio", p:{ items:[{e:"🛡️",t:"Hedge",s:"Reduce a risk you already have"},{e:"🎲",t:"Speculate",s:"Take a risk to make a profit"}] }, steps:[
    { t:"Derivatives are used to {hedge}: to reduce a risk you already have." },
    { t:"Or to {speculate}: to bet on a price." } ]},
  { h:"A quick sum", viz:"formula", p:{ f:"Gain = (Market price − Agreed price) × Quantity", sub:["$400","×","10 tonnes","=","$4,000"] }, steps:[
    { t:"Lock in 10 tonnes at $3,000, and suppose the market price at delivery is $3,400." },
    { t:"You gain $400 a tonne: $4,000 in total." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Its value derives from an underlying","You own a promise, not the thing","Used to hedge, or to speculate"] }, steps:[
    { t:"A derivative is a promise about a price.", v:2 },
    { t:"The same contract can reduce risk for one person, and be a bet for another.", v:3 } ]}
]},

"9-2": { scenes:[
  { h:"Lock in tomorrow's price today", viz:"timeline", p:{ dir:"fwd", a:{s:"Today",t:"Agree $1.00"}, b:{s:"In three months",t:"Pay $1.00"}, op:"Price locked", cap:"Whatever the market does" }, steps:[
    { t:"A {forward} is a private deal to buy or sell something at a set price on a future date." },
    { t:"Brewline agrees to buy milk at $1 a litre in three months. Whatever happens to the price, it pays $1." } ]},
  { h:"How it turns out", viz:"rows", p:{ rows:[{l:"Milk rises to $1.20",v:"Saves 20¢",s:1,k:"green"},{l:"Milk falls to $0.90",v:"Overpays 10¢",s:2,k:"coral"}] }, steps:[
    { t:"If milk rises to $1.20, Brewline saves 20 cents a litre." },
    { t:"If it falls to 90 cents, Brewline overpays by 10 cents. That is the price of certainty." } ]},
  { h:"Futures: forwards on an exchange", viz:"trio", p:{ rows:true, items:[{e:"📏",t:"Standardised",s:"Same sizes, same dates"},{e:"🏛️",t:"Exchange-traded",s:"The exchange guarantees both sides"},{e:"📆",t:"Settled daily",s:"Gains and losses paid every day"}] }, steps:[
    { t:"A {future} is a standardised forward, traded on an exchange." },
    { t:"The exchange guarantees both sides, so neither has to trust the other." },
    { t:"Gains and losses are settled every day. That is called {marking to market}." } ]},
  { h:"Buyers and sellers", viz:"rows", p:{ rows:[{l:"You sell 1,000 barrels forward at",v:"$80",s:1},{l:"Price at maturity",v:"$70",s:2},{l:"Your gain",v:"$10,000",s:3,k:"gold"}] }, steps:[
    { t:"Buyers gain if prices rise. Sellers gain if they fall. Say you sell 1,000 barrels of oil forward at $80." },
    { t:"At maturity the price is $70." },
    { t:"You sell at $80 what is now worth only $70. A gain of $10 a barrel, or $10,000." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Forward: a private deal at a fixed future price","Future: standardised, on an exchange","Buyers gain when prices rise, sellers when they fall"] }, steps:[
    { t:"Forwards and futures lock in a price today for a deal tomorrow.", v:2 },
    { t:"You give up the chance of a better price, in exchange for certainty.", v:3 } ]}
]},

"9-3": { scenes:[
  { h:"A right, not a duty", viz:"trio", p:{ items:[{e:"🎟️",t:"Call option",s:"The right to buy"},{e:"🎯",t:"Strike price",s:"The price you can buy at"},{e:"💵",t:"Premium",s:"What the right costs"}] }, steps:[
    { t:"A {call option} gives you the right, but not the obligation, to buy something at a fixed price before an expiry date." },
    { t:"That fixed price is the {strike price}." },
    { t:"You pay a {premium|option premium} for the right." } ]},
  { h:"If the share rises", viz:"rows", p:{ rows:[{l:"Strike",v:"$5.00",s:1},{l:"Share ends at",v:"$6.00",s:1},{l:"Gain from exercising",v:"$1.00",s:2,k:"green"},{l:"Premium paid",v:"−$0.50",s:2,k:"coral"},{l:"Net profit",v:"$0.50",s:3,k:"gold"}] }, steps:[
    { t:"A call on Brewline has a strike of $5, and costs 50 cents. Suppose the share ends at $6." },
    { t:"You exercise: buy at $5, and gain $1." },
    { t:"Minus the 50 cent premium, your net profit is 50 cents a share." } ]},
  { h:"If it does not", viz:"rows", p:{ rows:[{l:"Share ends at",v:"$4.50",s:1},{l:"You let the option lapse",v:"No trade",s:2},{l:"Your loss",v:"−$0.50",s:2,k:"coral"}] }, steps:[
    { t:"Suppose instead the share ends at $4.50. There is no point buying at $5." },
    { t:"You let the option lapse. You lose the premium, and nothing more." } ]},
  { h:"Break-even", viz:"formula", p:{ f:"Break-even = Strike + Premium", sub:["$5.00","+","$0.50","=","$5.50"] }, steps:[
    { t:"To make money, the share has to rise by more than the premium." },
    { t:"The break-even is the strike plus the premium: $5.50." } ]},
  { h:"Your turn: where does the share end?", viz:"play", p:{ sl:[{id:"slP",l:"Share price at expiry",min:2,max:9,val:6,step:.1,pre:"$"}],
      out:v=>{ const n=Math.max(0,v.slP-5)-.5; return [{l:"You",v:v.slP>5?"Exercise":"Let it lapse"},{l:"Profit per share",v:(n<0?"−$":"$")+Math.abs(n).toFixed(2),k:n<0?"coral":"green"}]; }, bar:v=>100*(Math.max(0,v.slP-5)+0)/4 }, steps:[
    { t:"Your turn. This call has a $5 strike and cost 50 cents. Move the share price, and see what you would do.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["A call: the right to buy at the strike","Your loss is capped at the premium","Break-even = strike + premium"] }, steps:[
    { t:"A call is the right, not the duty, to buy.", v:1 },
    { t:"The most you can lose is the premium. The upside is open.", v:3 } ]}
]},

"9-4": { scenes:[
  { h:"The right to sell", viz:"trio", p:{ items:[{e:"🎟️",t:"Call",s:"The right to buy"},{e:"🛡️",t:"Put",s:"The right to sell"}] }, steps:[
    { t:"A {put option} is the mirror image of a call. It gives the buyer the right, but not the obligation, to sell at the {strike price}." },
    { t:"A put gains value when the price falls. So it works like insurance on something you own." } ]},
  { h:"Maya's insurance", viz:"rows", p:{ rows:[{l:"Shares today",v:"$100",s:1},{l:"Put strike",v:"$95",s:1},{l:"Premium",v:"$3",s:1},{l:"Shares fall to",v:"$80",s:2,k:"coral"},{l:"Net gain on the put",v:"$12",s:3,k:"gold"}] }, steps:[
    { t:"Maya's shares trade at $100. She buys a put with a $95 strike, for $3." },
    { t:"The shares fall to $80." },
    { t:"She can still sell at $95: a gain of $15, less the $3 premium. $12 a share." } ]},
  { h:"If the shares rise", viz:"rows", p:{ rows:[{l:"Shares rise to",v:"$120",s:1,k:"green"},{l:"The put expires unused",v:"−$3",s:2,k:"coral"}] }, steps:[
    { t:"If the shares rise to $120 instead, she lets the put expire." },
    { t:"She loses only the $3 premium. That is the most a put buyer can ever lose." } ]},
  { h:"The other side", viz:"pay", p:{ a:{e:"🧍",l:"Put buyer"}, b:{e:"🏦",l:"Put seller"}, amt:"Premium", back:"Protection", tag:"The seller takes the risk" }, steps:[
    { t:"The seller, also called the writer, collects the premium." },
    { t:"In return, they take on the risk of having to buy at the strike." } ]},
  { h:"Break-even", viz:"formula", p:{ f:"Break-even = Strike − Premium", sub:["$100","−","$5","=","$95"] }, steps:[
    { t:"A put buyer breaks even once the price has fallen below the strike by the premium." },
    { t:"With a $100 strike and a $5 premium, that is $95." } ]},
  { h:"The short version", viz:"recap", p:{ points:["A put: the right to sell at the strike","It gains when prices fall","Insurance for something you hold"] }, steps:[
    { t:"A put is the right to sell, whatever happens to the price.", v:2 },
    { t:"You pay a premium, and in return your downside has a floor.", v:3 } ]}
]},

"9-5": { scenes:[
  { h:"Drawing a call", viz:"chart", p:{ yl:"Profit at expiry", xl:["Share at $30","Share at $70"], zero:0, series:[{pts:[[30,-4],[50,-4],[70,16]],l:"Buy a call: strike $50, premium $4",s:1}], marks:[{x:50,y:-4,l:"Strike $50",pos:"below",s:1},{x:54,y:0,l:"Break-even $54",pos:"left",s:2}] }, steps:[
    { t:"A payoff diagram plots your profit at expiry against the price of the underlying. This is a call with a $50 strike, which cost $4." },
    { t:"Below the strike, you lose the $4 premium. Above it, profit rises one for one. Break-even is $54." } ]},
  { h:"Drawing a put", viz:"chart", p:{ yl:"Profit at expiry", xl:["Share at $30","Share at $70"], zero:0, series:[{pts:[[30,16],[50,-4],[70,-4]],k:"gold",l:"Buy a put: strike $50, premium $4",s:1}], marks:[{x:50,y:-4,l:"Strike $50",pos:"below",k:"gold",s:1},{x:46,y:0,l:"Break-even $46",pos:"right",k:"gold",s:2}] }, steps:[
    { t:"Now the put, with the same $50 strike and $4 premium. Above the strike, you lose the premium." },
    { t:"As the price falls below the strike, the profit rises. Break-even is $46." } ]},
  { h:"The writer's mirror image", viz:"chart", p:{ yl:"Profit at expiry", xl:["Share at $30","Share at $70"], zero:0, series:[{pts:[[30,-4],[50,-4],[70,16]],l:"Call buyer",s:1},{pts:[[30,4],[50,4],[70,-16]],k:"coral",l:"Call writer",s:2}] }, steps:[
    { t:"The seller of an option, the writer, has the exact mirror image." },
    { t:"Their gain is limited to the premium. Their losses can be large." } ]},
  { h:"Check it with numbers", viz:"rows", p:{ rows:[{l:"Call: strike $40, premium $3",v:"",s:1,k:"sub"},{l:"Share ends at",v:"$50",s:1},{l:"Above the strike by",v:"$10",s:2},{l:"Profit after the premium",v:"$7",s:3,k:"gold"}] }, steps:[
    { t:"Take a call with a $40 strike, which cost $3. The share ends at $50." },
    { t:"It is $10 above the strike." },
    { t:"Less the $3 premium, the profit is $7 a share." } ]},
  { h:"Your turn: call against put", viz:"play", p:{ sl:[{id:"slP",l:"Share price at expiry",min:20,max:80,val:50,pre:"$"},{id:"slK",l:"Strike of both options",min:30,max:70,val:50,pre:"$"}],
      out:v=>{ const c=Math.max(0,v.slP-v.slK)-4, q=Math.max(0,v.slK-v.slP)-4, f=n=>(n<0?"−$":"+$")+Math.abs(n); return [{l:"Call buyer",v:f(c),k:c<0?"coral":"green"},{l:"Put buyer",v:f(q),k:q<0?"coral":"green"}]; } }, steps:[
    { t:"Your turn. Both options cost $4. Move the share price and the strike, and compare the call with the put.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Call: flat, then rising above the strike","Put: rising as the price falls below it","Writers get the mirror image"] }, steps:[
    { t:"Draw the payoff, and the option explains itself.", v:2 },
    { t:"Buyers risk only the premium. Writers earn only the premium.", v:3 } ]}
]},

"9-6": { scenes:[
  { h:"Trade your cash flows", viz:"swap", p:{ a:{e:"📌",l:"Fixed rate"}, b:{e:"🌊",l:"Floating rate"} }, steps:[
    { t:"A {swap} is an agreement to exchange streams of payments." },
    { t:"In an interest rate swap, one side pays a fixed rate and receives a floating rate. The other side does the reverse." } ]},
  { h:"Brewline's worry", viz:"rows", p:{ rows:[{l:"Loan",v:"$500k",s:1},{l:"Rate today: base + 2%",v:"7%",s:1},{l:"If the base rate rises 2 points",v:"9%",s:2,k:"coral"}] }, steps:[
    { t:"Brewline has a $500,000 loan at a floating rate: the base rate plus 2%. Today that comes to 7%." },
    { t:"If rates rise, so does its interest bill. Brewline wants certainty." } ]},
  { h:"The swap", viz:"flow", p:{ nodes:[{e:"☕",t:"Loan: Brewline pays floating",d:"Base + 2%"},{e:"🔁",t:"Swap: Brewline receives floating",d:"It cancels out the loan rate"},{e:"📌",t:"Swap: Brewline pays fixed",d:"6.5%, whatever happens",k:"gold"}] }, steps:[
    { t:"So it enters a swap. It receives the floating rate, which cancels out what it pays on the loan.", v:2 },
    { t:"And it pays a fixed 6.5%. Whatever the base rate does, Brewline's net cost is 6.5%.", v:3 } ]},
  { h:"Only the difference moves", viz:"rows", p:{ rows:[{l:"Floating at 9%: the swap pays Brewline",v:"2.5%",s:1,k:"green"},{l:"Floating at 5%: Brewline pays",v:"1.5%",s:2,k:"coral"}] }, steps:[
    { t:"Usually only the net difference changes hands. If the floating rate rises to 9%, the swap pays Brewline the 2.5 point difference." },
    { t:"If it falls to 5%, Brewline pays the 1.5 point difference." } ]},
  { h:"A quick sum", viz:"formula", p:{ f:"Net received = (Floating − Fixed) × Notional", sub:["2%","×","$1,000k","=","$20k"] }, steps:[
    { t:"The payments are worked out on a notional amount. Say $1 million, where Brewline pays 6% fixed and receives 8% floating." },
    { t:"It receives the 2% difference: $20,000 for the year." } ]},
  { h:"The short version", viz:"recap", p:{ points:["A swap exchanges streams of payments","Floating into fixed buys certainty","Only the net difference is paid"] }, steps:[
    { t:"A swap lets you trade your cash flows for someone else's.", v:2 },
    { t:"Currency swaps do the same thing with payments in two currencies.", v:3 } ]}
]},

"9-7": { scenes:[
  { h:"Same tool, opposite aims", viz:"trio", p:{ items:[{e:"🛡️",t:"Hedging",s:"Offsets a risk you already have"},{e:"🎲",t:"Speculating",s:"Creates a new risk, for profit"}] }, steps:[
    { t:"{Hedging} uses a derivative to reduce a risk you already have." },
    { t:"{Speculating} uses one to take on risk, in search of profit." } ]},
  { h:"Hedgers", viz:"trio", p:{ rows:true, items:[{e:"✈️",t:"An airline",s:"Buys fuel futures"},{e:"🚢",t:"An exporter",s:"Sells foreign currency forward"},{e:"📈",t:"An investor",s:"Buys puts on shares they own"}] }, steps:[
    { t:"An airline buying fuel futures is hedging. So is an exporter selling its foreign currency forward.", v:2 },
    { t:"And so is an investor buying puts on shares they already own.", v:3 } ]},
  { h:"The farmer and the trader, per tonne", viz:"rows", p:{ rows:[{l:"Farmer sells wheat futures at",v:"$200",s:1},{l:"Trader buys the same futures at",v:"$200",s:2},{l:"Wheat falls to",v:"$150",s:3,k:"coral"},{l:"Farmer's futures gain",v:"+$50",s:4,k:"green"},{l:"Trader loses",v:"−$50",s:4,k:"coral"}] }, steps:[
    { t:"A farmer sells wheat futures at $200 a tonne, to lock in the price of the harvest. That is a hedge." },
    { t:"A trader with no wheat buys the same futures, betting that prices will rise. That is speculation." },
    { t:"Wheat falls to $150." },
    { t:"The farmer's futures gain $50 a tonne, which makes up for the cheaper harvest. The trader simply loses $50 a tonne." } ]},
  { h:"Leverage raises the stakes", viz:"trio", p:{ items:[{e:"🔍",t:"Small move",s:"In the price"},{e:"💥",t:"Large result",s:"A big gain, or a big loss"}] }, steps:[
    { t:"Speculators often use leverage." },
    { t:"So a small move in the price can produce a large gain, or a large loss." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Hedging: offsets an existing risk","Speculating: takes on a new one","Same instrument, opposite intentions"] }, steps:[
    { t:"The instrument is the same. The intention is the opposite.", v:2 },
    { t:"The question to ask is whether it offsets a risk, or creates one.", v:3 } ]}
]},

// ===== Valuation & Financial Modelling (units 10 and 11) =====
"10-1": { scenes:[
  { h:"Money later is worth less", viz:"choice", p:{ a:{s:"Today",t:"$100"}, b:{s:"Next year",t:"$100"}, pick:0 }, steps:[
    { t:"$100 next year is worth less than $100 today." },
    { t:"Because today's money could be invested, and earn a return." } ]},
  { h:"Compounding, run backwards", viz:"timeline", p:{ dir:"back", a:{s:"Worth today",t:"$1,000"}, b:{s:"Due in one year",t:"$1,100"}, op:"÷ 1.10", cap:"Discounting at 10%" }, steps:[
    { t:"{Discounting} reverses compounding. Take $1,100 due in one year, at a rate of 10%." },
    { t:"Divide by 1.10, and you get $1,000. That is its {present value}." } ]},
  { h:"One division for every year", viz:"formula", p:{ f:"PV = FV ÷ (1 + r)^n", sub:["$1,210","÷","1.21","=","$1,000"] }, steps:[
    { t:"For more years, divide once for each year. Present value is the future value, divided by 1 plus the rate, to the power of the number of years." },
    { t:"$1,210 due in two years, at 10%, is also worth $1,000 today." } ]},
  { h:"What the rate stands for", viz:"trio", p:{ items:[{e:"⏳",t:"The wait",s:"Time has a price"},{e:"🎲",t:"The risk",s:"Riskier cash, higher rate"}] }, steps:[
    { t:"The {discount rate} reflects two things. The wait." },
    { t:"And the risk. The riskier the cash flow, the higher the rate, and the lower its present value." } ]},
  { h:"Your turn: bring it back to today", viz:"playPV", p:{ fv:1331, years:3, rate:10 }, steps:[
    { t:"Your turn. This is $1,331 due in the future. Change the wait and the rate, and watch what it is worth today.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Future money is worth less today","PV = FV ÷ (1 + rate)^years","Higher rate or longer wait: lower value"] }, steps:[
    { t:"Discounting turns future money into today's money.", v:2 },
    { t:"The longer the wait and the higher the rate, the less it is worth.", v:3 } ]}
]},

"10-2": { scenes:[
  { h:"Add up the present values", viz:"rows", p:{ rows:[{l:"Pay today for a kiosk",v:"−$1,000",s:1,k:"coral"},{l:"Receive in one year",v:"$1,200",s:2},{l:"Worth today, at 10%",v:"$1,091",s:2},{l:"Net present value",v:"+$91",s:3,k:"gold"}] }, steps:[
    { t:"{Net present value}, or NPV, adds up the present values of all of a project's cash flows, including the upfront cost. Brewline opens a kiosk for $1,000." },
    { t:"It returns $1,200 in a year. Discounted at 10%, that is worth about $1,091 today." },
    { t:"Minus the $1,000 cost, the NPV is about $91." } ]},
  { h:"What the sign means", viz:"trio", p:{ rows:true, items:[{e:"✅",t:"NPV above zero",s:"Creates value"},{e:"❌",t:"NPV below zero",s:"Destroys value"}] }, steps:[
    { t:"A positive NPV means the project creates value at that discount rate." },
    { t:"A negative one means it destroys value." } ]},
  { h:"The project's own return", viz:"formula", p:{ f:"IRR = Cash back ÷ Cash invested − 1", sub:["$1,200","÷","$1,000","−","1","=","20%"] }, steps:[
    { t:"The {internal rate of return}, or IRR, is the discount rate at which the NPV is exactly zero. It is the project's own break-even return." },
    { t:"For the kiosk, $1,200 back on $1,000 is an IRR of 20%." } ]},
  { h:"NPV falls as the rate rises", viz:"chart", p:{ yl:"NPV of the kiosk", xl:["Discount rate 0%","40%"], zero:0, series:[{pts:curve(r=>1200/(1+r/100)-1000,0,40,20),s:1}], marks:[{x:10,y:90.9,l:"At 10%: +$91",pos:"right",s:1},{x:20,y:0,l:"IRR: 20%",pos:"right",k:"gold",s:2}] }, steps:[
    { t:"The higher the discount rate, the lower the NPV." },
    { t:"Where the line crosses zero, you have the IRR. If the IRR beats the return you require, the project is worth doing." } ]},
  { h:"Your turn: judge a project", viz:"play", p:{ sl:[{id:"slI",l:"Invest today",min:500,max:5000,val:2000,step:100,pre:"$"},{id:"slB",l:"Receive in one year",min:500,max:7000,val:2420,step:10,pre:"$"},{id:"slR",l:"Discount rate",min:0,max:30,val:10,suf:"%"}],
      out:v=>{ const n=v.slB/(1+v.slR/100)-v.slI, i=100*(v.slB/v.slI-1); return [{l:"NPV",v:usd(n),k:n<0?"coral":"green"},{l:"IRR",v:i.toFixed(1)+"%",k:"gold"}]; } }, steps:[
    { t:"Your turn. Set the cost, the payback and the discount rate. Is it worth doing?", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["NPV: how much value is created","IRR: the rate at which NPV is zero","Go ahead if NPV is positive"] }, steps:[
    { t:"NPV tells you how much value. IRR tells you what return.", v:2 },
    { t:"A project is worth doing when its NPV is above zero, or its IRR beats the return you require.", v:3 } ]}
]},

"10-3": { scenes:[
  { h:"Two kinds of money", viz:"trio", p:{ items:[{e:"🏦",t:"Debt",s:"Lenders want interest"},{e:"👥",t:"Equity",s:"Owners want a return for risk"}] }, steps:[
    { t:"Companies are funded by debt and by equity, and each has a cost. Lenders want interest: the {cost of debt}." },
    { t:"Shareholders want a return for their risk: the {cost of equity}." } ]},
  { h:"Debt gets a tax break", viz:"formula", p:{ f:"After-tax cost of debt = Cost of debt × (1 − Tax rate)", sub:["6%","×","0.75","=","4.5%"] }, steps:[
    { t:"Interest is tax-deductible, so debt is cheaper than it looks." },
    { t:"Brewline borrows at 6%. After 25% tax, the real cost is 4.5%." } ]},
  { h:"How Brewline is funded", viz:"mix", p:{ t:"Brewline's funding", segs:[{l:"Debt, at 4.5% after tax",v:40,t:"40%"},{l:"Equity, at 10%",v:60,t:"60%"}] }, steps:[
    { t:"The {weighted average cost of capital}, or WACC, blends the two by their share of the funding." },
    { t:"Brewline is 40% debt and 60% equity." } ]},
  { h:"Blend them", viz:"rows", p:{ rows:[{l:"Debt: 40% × 4.5%",v:"1.8%",s:1},{l:"Equity: 60% × 10%",v:"6.0%",s:2},{l:"WACC",v:"7.8%",s:3,k:"gold"}] }, steps:[
    { t:"40% of 4.5% is 1.8%." },
    { t:"60% of 10% is 6%." },
    { t:"Add them together: a WACC of 7.8%. That is the return the business must beat to create value." } ]},
  { h:"Your turn: blend your own", viz:"play", p:{ sl:[{id:"slD",l:"Funded by debt",min:0,max:100,val:50,step:5,suf:"%"},{id:"slK",l:"Cost of debt, after tax",min:1,max:12,val:4,step:.5,suf:"%"},{id:"slE",l:"Cost of equity",min:4,max:20,val:12,step:.5,suf:"%"}],
      out:v=>[{l:"WACC",v:(v.slD/100*v.slK+(1-v.slD/100)*v.slE).toFixed(1)+"%",k:"gold"}], bar:v=>5*(v.slD/100*v.slK+(1-v.slD/100)*v.slE) }, steps:[
    { t:"Your turn. Change the mix and the two costs, and watch the blended rate.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Debt and equity each have a cost","Use the after-tax cost of debt","WACC: the blended rate to beat"] }, steps:[
    { t:"WACC is the blended cost of the money a company uses.", v:2 },
    { t:"It is the discount rate for valuing the whole business.", v:3 } ]}
]},

"10-4": { scenes:[
  { h:"Three steps", viz:"flow", p:{ nodes:[{e:"🔮",t:"Forecast",d:"Free cash flow for a few years"},{e:"➗",t:"Discount",d:"Each year, at the WACC"},{e:"➕",t:"Add it up",d:"Plus a terminal value",k:"gold"}] }, steps:[
    { t:"A {DCF}, or discounted cash flow, values a business as the present value of its future {free cash flow}.", v:1 },
    { t:"Forecast the cash, discount each year at the {WACC|weighted average cost of capital}, and add it all up.", v:3 } ]},
  { h:"Three years of cash, at 10%", viz:"rows", p:{ rows:[{l:"Year 1: $100k ÷ 1.10",v:"$90.9k",s:1},{l:"Year 2: $110k ÷ 1.21",v:"$90.9k",s:2},{l:"Year 3: $121k ÷ 1.331",v:"$90.9k",s:2},{l:"Value of the forecast",v:"$272.7k",s:3,k:"gold"}] }, steps:[
    { t:"Say free cash flow is forecast at $100,000, $110,000 and $121,000, and the WACC is 10%. Year one is worth $90,900 today." },
    { t:"So are years two and three, once each is discounted." },
    { t:"Together, the three years are worth about $273,000." } ]},
  { h:"Everything after year three", viz:"formula", p:{ f:"Terminal value = FCF × (1 + g) ÷ (WACC − g)", sub:["$121k","×","1.02","÷","0.08","=","$1,543k"] }, steps:[
    { t:"A business does not stop after three years. The {terminal value} captures everything beyond the forecast, assuming a modest long-run growth rate." },
    { t:"With 2% growth, the terminal value at year three is about $1.54 million. Discounted back to today, it is worth about $1.16 million." } ]},
  { h:"Add it up", viz:"mix", p:{ t:"Enterprise value: about $1,432k", segs:[{l:"The three forecast years",v:273,t:"$273k"},{l:"Terminal value",v:1159,t:"$1,159k"}] }, steps:[
    { t:"Add the two together, and the enterprise value is about $1.43 million." },
    { t:"Notice how much of it is the terminal value. That is normal, and it is why the growth assumption matters so much." } ]},
  { h:"From the business to the shares", viz:"formula", p:{ f:"Equity value = Enterprise value − Net debt", sub:["$1,432k","−","$350k","=","$1,082k"] }, steps:[
    { t:"That sum is the value of the whole business." },
    { t:"Subtract net debt, and you have the equity value." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Forecast the free cash flow","Discount at the WACC, add a terminal value","EV − net debt = equity value"] }, steps:[
    { t:"A DCF is three steps: forecast the cash, discount it, and add it up.", v:2 },
    { t:"Then subtract net debt to get what the shares are worth.", v:3 } ]}
]},

"10-5": { scenes:[
  { h:"What are similar businesses selling for?", viz:"trio", p:{ items:[{e:"☕",t:"Chain A",s:"6× EBITDA"},{e:"☕",t:"Chain B",s:"7× EBITDA"},{e:"☕",t:"Chain C",s:"8× EBITDA"}] }, steps:[
    { t:"{Comparable companies} analysis, or comps, values a business using the multiples at which similar listed companies trade.", v:3 },
    { t:"Three listed coffee chains trade at 6, 7 and 8 times EBITDA. The median is 7 times.", v:3 } ]},
  { h:"Apply it to Brewline", viz:"formula", p:{ f:"Implied EV = Peer multiple × EBITDA", sub:["7×","×","$600k","=","$4,200k"] }, steps:[
    { t:"Multiply that median by Brewline's own EBITDA." },
    { t:"7 times $600,000 gives an enterprise value of about $4.2 million." } ]},
  { h:"Down to equity", viz:"rows", p:{ rows:[{l:"Implied enterprise value",v:"$4,200k",s:1},{l:"Net debt",v:"−$350k",s:2,k:"coral"},{l:"Implied equity value",v:"$3,850k",s:2,k:"gold"}] }, steps:[
    { t:"That is the value of the whole business." },
    { t:"Subtract $350,000 of net debt, and the equity is worth about $3.85 million." } ]},
  { h:"Quick, but borrowed", viz:"trio", p:{ rows:true, items:[{e:"✅",t:"Quick and market-based",s:"Uses real prices, today"},{e:"⚠️",t:"Inherits the market's mood",s:"And no two companies are alike"}] }, steps:[
    { t:"Comps are quick, and based on real market prices." },
    { t:"But they inherit whatever mood the market is in. And no two companies are truly alike." } ]},
  { h:"Your turn: value by multiple", viz:"play", p:{ sl:[{id:"slM",l:"Peer multiple",min:3,max:15,val:9,step:.5,suf:"×"},{id:"slE",l:"EBITDA",min:100,max:2000,val:500,step:50,pre:"$",suf:"k"},{id:"slD",l:"Net debt",min:0,max:2000,val:700,step:50,pre:"$",suf:"k"}],
      out:v=>[{l:"Enterprise value",v:kd(v.slM*v.slE)},{l:"Equity value",v:kd(v.slM*v.slE-v.slD),k:v.slM*v.slE<v.slD?"coral":"gold"}] }, steps:[
    { t:"Your turn. Pick a multiple, an EBITDA and the net debt, and read off the two values.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Pick a peer group","Apply the median multiple","Subtract net debt for equity value"] }, steps:[
    { t:"Comps ask one question: what are similar businesses selling for?", v:2 },
    { t:"Fast and useful. Just remember the market can be wrong about all of them at once.", v:3 } ]}
]},

"10-6": { scenes:[
  { h:"Two methods", viz:"trio", p:{ items:[{e:"🔬",t:"DCF",s:"Intrinsic: Brewline's own cash flows"},{e:"🏪",t:"Comps",s:"Market: what peers trade at"}] }, steps:[
    { t:"Real valuations triangulate. A DCF gives an intrinsic value, from Brewline's own cash flows." },
    { t:"Comps give a market value, from its peers." } ]},
  { h:"Brewline, valued two ways", viz:"race", p:{ max:4200, base:3000, unit:"$k", rows:[{l:"DCF: WACC 8%, growth 2%",v:4000,s:1},{l:"Comps: 7× EBITDA",v:4200,s:2,k:"gold"}], cap:"Enterprise value" }, steps:[
    { t:"The DCF values Brewline at about $4 million." },
    { t:"Comps say about $4.2 million. Close enough to trust. If the two disagreed wildly, you would question the assumptions." } ]},
  { h:"A range, not a point", viz:"rows", p:{ rows:[{l:"Enterprise value",v:"$3.9m to $4.3m",s:1},{l:"Net debt",v:"−$0.35m",s:2,k:"coral"},{l:"Equity value",v:"$3.55m to $3.95m",s:3,k:"green"}] }, steps:[
    { t:"Present the result as a range, not a single number. Here: $3.9 million to $4.3 million." },
    { t:"Subtract net debt of $350,000." },
    { t:"The equity is worth roughly $3.55 million to $3.95 million." } ]},
  { h:"Show the sensitivity", viz:"chart", p:{ yl:"Brewline's DCF value", xl:["WACC 7%","WACC 11%"], ymin:2200, ymax:5600, series:[{pts:curve(w=>24000/(w-2),7,11,16),s:1}], marks:[{x:8,y:4000,l:"8%: $4.0m",s:1},{x:9,y:3429,l:"9%: $3.4m",k:"gold",s:2},{x:10.6,y:2791,l:"11%: $2.7m",pos:"below",k:"coral",s:2}] }, steps:[
    { t:"Then show how sensitive the answer is. What if the WACC is 9%, or 11%?" },
    { t:"A small change in the discount rate moves the value a long way. The number is only as good as the story behind it." } ]},
  { h:"The short version", viz:"recap", p:{ points:["DCF: intrinsic value. Comps: market value","Give a range, not a point","Show what happens when assumptions change"] }, steps:[
    { t:"Two methods, one range, and a judgement.", v:2 },
    { t:"A good valuation always shows how it changes when the assumptions do.", v:3 } ]}
]},

"11-1": { scenes:[
  { h:"A machine for asking what if", viz:"flow", p:{ dir:"row", nodes:[{e:"🎛️",t:"Inputs",d:"Assumptions"},{e:"⚙️",t:"Calculations",d:"The maths"},{e:"📊",t:"Outputs",d:"The answer",k:"gold"}] }, steps:[
    { t:"A {financial model} is a spreadsheet that forecasts a company's future from a small set of {assumptions}: growth, margins, investment.", v:1 },
    { t:"Good models run one way. Inputs feed calculations, and calculations feed outputs.", v:3 } ]},
  { h:"Three statements, linked", viz:"flow", p:{ dir:"row", nodes:[{e:"📈",t:"Income statement",s:1},{e:"⚖️",t:"Balance sheet",s:1},{e:"💧",t:"Cash flow",s:1}] }, steps:[
    { t:"A {three-statement model} links the income statement, the balance sheet and the cash flow statement." },
    { t:"So a change anywhere flows everywhere." } ]},
  { h:"One input, every consequence", viz:"rows", p:{ rows:[{l:"Revenue growth",v:"10% → 15%",s:1,k:"gold"},{l:"Profit",v:"Updates",s:2,k:"green"},{l:"Cash",v:"Updates",s:2,k:"green"},{l:"Balance sheet",v:"Updates",s:2,k:"green"}] }, steps:[
    { t:"Change Brewline's revenue growth from 10% to 15%." },
    { t:"A linked model updates profit, cash and the balance sheet in one go." } ]},
  { h:"Only as good as its assumptions", viz:"choice", p:{ a:{s:"Perfect formulas",t:"Precise"}, b:{s:"Realistic assumptions",t:"Right"}, pick:1 }, steps:[
    { t:"A model is only as good as its assumptions." },
    { t:"Perfect formulas on top of unrealistic growth just give you precise-looking nonsense." } ]},
  { h:"The short version", viz:"recap", p:{ points:["A model forecasts from assumptions","Inputs, then calculations, then outputs","Linked statements update together"] }, steps:[
    { t:"A model is a machine for asking: what if?", v:2 },
    { t:"Change one input, and it shows you every consequence.", v:3 } ]}
]},

"11-2": { scenes:[
  { h:"Forecast the drivers, not the total", viz:"formula", p:{ f:"Revenue = Shops × Revenue per shop", sub:["12","×","$200k","=","$2,400k"] }, steps:[
    { t:"Rather than guessing next year's revenue, good models build it from {forecast drivers}: things you can reason about." },
    { t:"For Brewline: 12 shops, making $200,000 each, is $2.4 million." } ]},
  { h:"Next year", viz:"rows", p:{ rows:[{l:"Shops",v:"12 → 14",s:1},{l:"Revenue per shop",v:"$200k → $205k",s:2},{l:"Forecast revenue",v:"$2,870k",s:3,k:"gold"}] }, steps:[
    { t:"Next year, Brewline plans 14 shops." },
    { t:"Each should make a little more: $205,000." },
    { t:"14 times $205,000 is $2.87 million. Growth of about 20%." } ]},
  { h:"Where the growth comes from", viz:"mix", p:{ t:"Brewline's extra $470k of sales", segs:[{l:"From new shops",v:400,t:"$400k"},{l:"From higher sales per shop",v:70,t:"$70k"}] }, steps:[
    { t:"Splitting the growth by driver shows where it comes from." },
    { t:"Most of it is new shops, not higher sales per shop. So the forecast depends on those shops opening on time." } ]},
  { h:"Other businesses, other drivers", viz:"trio", p:{ rows:true, items:[{e:"☕",t:"Coffee chain",s:"Shops × revenue per shop"},{e:"📱",t:"App",s:"Users × price × months"},{e:"✈️",t:"Airline",s:"Seats × how full × fare"}] }, steps:[
    { t:"Every business has its own drivers. For an app: users, times price, times months.", v:2 },
    { t:"Each driver gets its own {growth rate}, so you can see exactly which assumption the forecast rests on.", v:3 } ]},
  { h:"Your turn: forecast Brewline", viz:"play", p:{ sl:[{id:"slS",l:"Shops",min:5,max:40,val:14},{id:"slP",l:"Revenue per shop",min:100,max:300,val:205,step:5,pre:"$",suf:"k"}],
      out:v=>{ const r=v.slS*v.slP, g=100*(r/2400-1); return [{l:"Forecast revenue",v:kd(r),k:"gold"},{l:"Against this year",v:(g<0?"−":"+")+Math.abs(g).toFixed(0)+"%",k:g<0?"coral":"green"}]; } }, steps:[
    { t:"Your turn. Brewline made $2.4 million this year. Set the two drivers for next year.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Build revenue from drivers","Give each driver its own growth rate","See which assumption matters most"] }, steps:[
    { t:"Forecast the drivers, and the total takes care of itself.", v:2 },
    { t:"You can then see, and argue about, the assumption that really matters.", v:3 } ]}
]},

"11-3": { scenes:[
  { h:"Net income is the hinge", viz:"flow", p:{ nodes:[{e:"📈",t:"Net income",d:"From the income statement",v:"$315k"},{e:"⚖️",t:"Retained earnings",d:"$385k + $315k − $100k dividends",v:"$600k"},{e:"💧",t:"Cash flow statement",d:"Net income is its first line",k:"gold"}] }, steps:[
    { t:"In a linked model, net income is the hinge. It flows into {retained earnings} on the balance sheet.", v:2 },
    { t:"And it is the first line of the cash flow statement.", v:3 } ]},
  { h:"Fixed assets roll forward", viz:"rows", p:{ rows:[{l:"Opening fixed assets",v:"$1,100k",s:1},{l:"Capex",v:"+$260k",s:2,k:"green"},{l:"Depreciation",v:"−$120k",s:2,k:"coral"},{l:"Closing fixed assets",v:"$1,240k",s:3,k:"gold"}] }, steps:[
    { t:"Fixed assets roll forward each year. Start with $1.1 million." },
    { t:"Capex adds $260,000. Depreciation takes off $120,000." },
    { t:"Closing fixed assets: $1.24 million." } ]},
  { h:"The same items move cash", viz:"trio", p:{ rows:true, items:[{e:"🏗️",t:"Capex",s:"Raises fixed assets, reduces cash"},{e:"⏳",t:"Depreciation",s:"Lowers fixed assets, added back to cash flow"},{e:"📦",t:"Working capital",s:"Moves between balance sheet and cash flow"}] }, steps:[
    { t:"Capex raises fixed assets, and reduces cash." },
    { t:"Depreciation reduces fixed assets, and is added back in the cash flow statement." },
    { t:"Changes in working capital move between the balance sheet and operating cash flow." } ]},
  { h:"The check", viz:"rows", p:{ rows:[{l:"Closing cash, cash flow statement",v:"$150k",s:1},{l:"Cash, balance sheet",v:"$150k",s:1},{l:"The balance sheet balances",v:"✓",s:2,k:"green"}] }, steps:[
    { t:"Closing cash on the cash flow statement must equal cash on the balance sheet." },
    { t:"If the balance sheet balances, the links work. If it does not, something is broken." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Net income feeds two statements","Capex and depreciation roll fixed assets forward","If it balances, the links work"] }, steps:[
    { t:"Every number in a linked model has a second home somewhere else.", v:2 },
    { t:"The balance sheet is the test: if it balances, the model holds together.", v:3 } ]}
]},

"11-4": { scenes:[
  { h:"One model, many futures", viz:"race", p:{ max:5000, base:2000, unit:"$k", rows:[{l:"Base: 14 shops, $205k each",v:4000,s:1},{l:"Downside: 12 shops, $195k each",v:3100,s:2,k:"coral"},{l:"Upside: 16 shops, $215k each",v:5000,s:3,k:"gold"}], cap:"Brewline's enterprise value" }, steps:[
    { t:"{Scenario analysis} runs the model under whole sets of assumptions. In Brewline's base case, it is worth $4 million." },
    { t:"In the downside case, with fewer and weaker shops, $3.1 million." },
    { t:"In the upside case, $5 million." } ]},
  { h:"A sensitivity changes one thing", viz:"rows", p:{ rows:[{l:"WACC 7%",v:"$4.8m",s:1},{l:"WACC 8%",v:"$4.0m",s:1,k:"gold"},{l:"WACC 9%",v:"$3.4m",s:2},{l:"WACC 10%",v:"$3.0m",s:2}] }, steps:[
    { t:"A sensitivity changes just one input at a time, to see how far the output moves." },
    { t:"Here, each extra point on the WACC takes hundreds of thousands of dollars off the value." } ]},
  { h:"How bad is the downside?", viz:"formula", p:{ f:"Fall = (Base − Downside) ÷ Base", sub:["$900k","÷","$4,000k","=","22.5%"] }, steps:[
    { t:"Measure the downside against the base case." },
    { t:"$3.1 million is 22.5% below $4 million." } ]},
  { h:"Your turn: run a scenario", viz:"play", p:{ sl:[{id:"slS",l:"Shops",min:10,max:18,val:14},{id:"slP",l:"Revenue per shop",min:180,max:230,val:205,step:5,pre:"$",suf:"k"}],
      out:v=>{ const e=4000+1.7*(v.slS*v.slP-2870); return [{l:"Enterprise value",v:kd(e),k:"gold"},{l:"Against the base case",v:(e<4000?"−":"+")+Math.abs(100*(e/4000-1)).toFixed(0)+"%",k:e<4000?"coral":"green"}]; }, bar:v=>(4000+1.7*(v.slS*v.slP-2870))/60 }, steps:[
    { t:"Your turn. Move the two drivers and build your own scenario for Brewline.", hold:true } ]},
  { h:"What they are for", viz:"trio", p:{ rows:true, items:[{e:"🎯",t:"Which assumptions matter",s:"Some barely move the answer"},{e:"📏",t:"How wide the range is",s:"From bad case to good case"}] }, steps:[
    { t:"Together they show which assumptions matter, and how wide the range of outcomes really is.", v:2 },
    { t:"A model with one number and no ranges is a guess with a spreadsheet attached.", v:2 } ]},
  { h:"The short version", viz:"recap", p:{ points:["Scenarios: whole sets of assumptions","Sensitivities: one input at a time","Always show the range"] }, steps:[
    { t:"Scenarios change the whole story. Sensitivities change one number.", v:2 },
    { t:"Use both, and always show the range.", v:3 } ]}
]},

"11-5": { scenes:[
  { h:"Three zones", viz:"flow", p:{ nodes:[{e:"🎛️",t:"Inputs",d:"Growth, margins, capex, WACC"},{e:"⚙️",t:"Calculations",d:"Always point at the inputs"},{e:"📊",t:"Outputs",d:"Enterprise and equity value",k:"gold"}] }, steps:[
    { t:"A clean DCF sheet has three zones. Inputs go in one place, colour-coded.", v:1 },
    { t:"Calculations refer to the inputs, never to typed-in numbers. Outputs sit at the bottom.", v:3 } ]},
  { h:"The calculation chain", viz:"flow", p:{ nodes:[{t:"Revenue",d:"From the drivers"},{t:"EBITDA",d:"Revenue × margin"},{t:"Less tax, capex, working capital",d:"The cash that has to go out"},{t:"Free cash flow",d:"What gets discounted",k:"gold"}] }, steps:[
    { t:"The calculations run in a chain: revenue, then EBITDA.", v:2 },
    { t:"Take off tax, capex and working capital, and you reach free cash flow.", v:4 } ]},
  { h:"Discount factors, at 10%", viz:"rows", p:{ rows:[{l:"Year 1 factor: 1 ÷ 1.10",v:"0.909",s:1},{l:"Year 2 factor: 1 ÷ 1.21",v:"0.826",s:2},{l:"Year 1: $100k × 0.909",v:"$90.9k",s:3,k:"gold"}] }, steps:[
    { t:"Each year gets a discount factor: 1, divided by 1 plus the WACC, to the power of the year. At 10%, year one is 0.909." },
    { t:"Year two is 0.826." },
    { t:"Multiply each year's cash flow by its factor. $100,000 in year one is worth $90,900 today." } ]},
  { h:"The outputs", viz:"rows", p:{ rows:[{l:"Sum of present values",v:"$273k",s:1},{l:"PV of terminal value",v:"+$1,159k",s:1},{l:"Enterprise value",v:"$1,432k",s:2,k:"green"},{l:"Net debt",v:"−$350k",s:3,k:"coral"},{l:"Equity value",v:"$1,082k",s:3,k:"gold"}] }, steps:[
    { t:"At the bottom, add the present values of the forecast and of the terminal value." },
    { t:"That is the enterprise value: about $1.43 million." },
    { t:"Subtract net debt of $350,000 for the equity value: about $1.08 million." } ]},
  { h:"Change one cell", viz:"trio", p:{ rows:true, items:[{e:"🔁",t:"Change the WACC to 9%",s:"The whole sheet re-prices"},{e:"🧪",t:"Sanity check",s:"Is the terminal value a plausible share?"}] }, steps:[
    { t:"Because every cell points at the inputs, changing the WACC to 9% re-prices the whole sheet." },
    { t:"Add one check: is the terminal value a plausible share of the total? If it is nearly all of it, look again at your growth rate." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Inputs, calculations, outputs","Never type numbers into formulas","Check the terminal value's share"] }, steps:[
    { t:"Inputs on top, maths in the middle, answer at the bottom.", v:2 },
    { t:"Build it that way, and one changed cell updates everything.", v:3 } ]}
]},

// ===== Economics & Central Banks (unit 16). Lesson 16-5 uses pounds on purpose: it needs a second currency. =====
// The pound sign is written as a marker that make.py swaps in after its dollars-only conversion.
"16-1": { scenes:[
  { h:"One rate that moves every loan", viz:"flow", p:{ nodes:[{e:"🏛️",t:"Central bank",d:"Sets the base rate"},{e:"🏦",t:"Banks",d:"Reprice loans and savings"},{e:"🏠",t:"Households and companies",d:"Borrow and spend more, or less"}] }, steps:[
    { t:"A {central bank} sets a {base rate} that steers borrowing costs across the whole economy.", v:1 },
    { t:"Banks pass it on in the rates they charge and pay. So households and companies feel it too.", v:3 } ]},
  { h:"Who they are", viz:"trio", p:{ rows:true, items:[{e:"🇺🇸",t:"Federal Reserve",s:"United States"},{e:"🇬🇧",t:"Bank of England",s:"United Kingdom"},{e:"🇪🇺",t:"European Central Bank",s:"The eurozone"}] }, steps:[
    { t:"The Federal Reserve in the United States, the Bank of England in the UK and the European Central Bank in the eurozone are all central banks.", v:3 } ]},
  { h:"Up to cool, down to support", viz:"trio", p:{ rows:true, items:[{e:"🔥",t:"Inflation too high",s:"Raise rates: borrowing gets dearer"},{e:"🧊",t:"Economy too weak",s:"Cut rates: borrowing gets cheaper"}] }, steps:[
    { t:"To cool {inflation}, it raises rates. Borrowing gets dearer, and saving more attractive." },
    { t:"To support a weak economy, it cuts them." } ]},
  { h:"The target", viz:"meter", p:{ val:"2%", sub:"Inflation target", segs:[{l:"Too low",k:"gold"},{l:"On target",k:"green"},{l:"Too high",k:"coral"}], at:50, ends:["Falling prices","Fast-rising prices"] }, steps:[
    { t:"Most governments give their central bank an {inflation target} of about 2%." },
    { t:"Low enough to feel stable. High enough to keep the economy clear of falling prices." } ]},
  { h:"What a rise means at home", viz:"rows", p:{ rows:[{l:"Base rate",v:"4% → 5%",s:1},{l:"Tracker mortgage: base + 1%",v:"5% → 6%",s:2},{l:"Interest a year, before",v:"$10,000",s:3},{l:"Interest a year, after",v:"$12,000",s:3,k:"gold"}] }, steps:[
    { t:"The base rate rises from 4% to 5%." },
    { t:"A tracker mortgage priced at the base rate plus 1% goes from 5% to 6%." },
    { t:"On a $200,000 mortgage, a year's interest rises from $10,000 to $12,000." } ]},
  { h:"Your turn: move the base rate", viz:"play", p:{ sl:[{id:"slM",l:"Tracker mortgage",min:50000,max:500000,val:150000,step:10000,pre:"$"},{id:"slB",l:"Base rate",min:0,max:10,val:4,step:.25,suf:"%"}],
      out:v=>[{l:"Mortgage rate",v:(v.slB+1).toFixed(2)+"%"},{l:"Interest a year",v:usd(v.slM*(v.slB+1)/100),k:"gold"}], bar:v=>(v.slB+1)*9 }, steps:[
    { t:"Your turn. This mortgage is priced at the base rate plus 1%. Move the base rate and watch the yearly interest.", hold:true } ]},
  { h:"The short version", viz:"recap", p:{ points:["Central banks set the base rate","Up to cool inflation, down to support growth","The target: about 2% inflation"] }, steps:[
    { t:"One rate, set in a meeting, moves every loan in the country.", v:2 },
    { t:"The aim is steady prices: inflation of about 2%.", v:3 } ]}
]},

"16-2": { scenes:[
  { h:"The size of an economy", viz:"count", p:{ e:"🏭", label:"Real GDP", from:2500, to:2550, unit:"$bn", badge:"+2%", a:"Last year", b:"This year" }, steps:[
    { t:"{GDP}, gross domestic product, is the total value of the goods and services an economy produces in a period." },
    { t:"If it rises from $2,500 billion to $2,550 billion, the economy grew by 2%." } ]},
  { h:"Real, not nominal", viz:"trio", p:{ items:[{e:"🏷️",t:"Nominal GDP",s:"Includes rising prices"},{e:"🎯",t:"Real GDP",s:"Inflation stripped out"}] }, steps:[
    { t:"Some of any rise is just higher prices." },
    { t:"{Real GDP} strips out inflation, so it shows whether output truly grew." } ]},
  { h:"The business cycle", viz:"chart", p:{ yl:"Output over time", ymin:-1.5, ymax:10, series:[{pts:curve(x=>x*.6+3*Math.sin(x*.9),0,12,60),s:1}], marks:[{x:2,y:4.1,l:"Peak",s:2},{x:5,y:.1,l:"Trough",pos:"below",k:"coral",s:2},{x:8.9,y:8.3,l:"Peak",s:2}] }, steps:[
    { t:"Economies do not grow in a straight line. They move through a {business cycle}." },
    { t:"Expansion, peak, contraction, trough. Then it starts again." } ]},
  { h:"When it shrinks", viz:"rows", p:{ rows:[{l:"Real GDP, first quarter",v:"−0.3%",s:1,k:"coral"},{l:"Real GDP, next quarter",v:"−0.2%",s:1,k:"coral"},{l:"Two falls in a row",v:"Recession",s:2,k:"gold"}] }, steps:[
    { t:"Real GDP falls 0.3% in one quarter, then 0.2% in the next." },
    { t:"Two quarters in a row of falling real GDP is the usual definition of a {recession}." } ]},
  { h:"The short version", viz:"recap", p:{ points:["GDP: everything an economy produces","Real GDP strips out inflation","Two falling quarters: a recession"] }, steps:[
    { t:"GDP measures the size of an economy. Real GDP shows whether it truly grew.", v:2 },
    { t:"Economies breathe in and out. A recession is the out breath.", v:3 } ]}
]},

"16-3": { scenes:[
  { h:"Inflation has an official recipe", viz:"basket", p:{ items:[{e:"🍞",l:"Food"},{e:"🏠",l:"Housing"},{e:"⛽",l:"Energy"},{e:"🚌",l:"Transport"}], a:{l:"Index a year ago",v:"125"}, b:{l:"Index now",v:"130"}, res:"Inflation: 4%" }, steps:[
    { t:"Inflation is measured with a price index. The {CPI}, the consumer prices index, tracks the cost of a basket of things a typical household buys." },
    { t:"The index was 125 a year ago, and it is 130 now. Inflation is 4%." } ]},
  { h:"Weighted by spending", viz:"mix", p:{ t:"A typical household's spending", segs:[{l:"Housing and bills",v:30},{l:"Food",v:15},{l:"Transport",v:15},{l:"Everything else",v:40,k:"soft"}], note:"Illustrative weights", ns:1, nk:"soft" }, steps:[
    { t:"Each item is weighted by how much households spend on it." },
    { t:"So a rise in rent moves the index far more than a rise in the price of stamps." } ]},
  { h:"The sum", viz:"formula", p:{ f:"Inflation = Change in the index ÷ Index a year ago", sub:["5","÷","125","=","4%"] }, steps:[
    { t:"Annual inflation is the percentage change in the index over a year." },
    { t:"A rise of 5 points, on 125, is 4%." } ]},
  { h:"Core inflation", viz:"race", p:{ max:4, unit:"%", rows:[{l:"Headline inflation",v:4,s:1,k:"gold"},{l:"Core: without food and energy",v:2.5,s:2}] }, steps:[
    { t:"{Core inflation} strips out food and energy, whose prices jump around. It shows the underlying trend." },
    { t:"If energy drove most of that 4%, core inflation might be only 2.5%. That is the number central banks watch most." } ]},
  { h:"The short version", viz:"recap", p:{ points:["CPI: the cost of a typical basket","Inflation: its change over a year","Core inflation shows the trend"] }, steps:[
    { t:"The CPI turns thousands of prices into one number.", v:2 },
    { t:"Core inflation tells you where that number is really heading.", v:3 } ]}
]},

"16-4": { scenes:[
  { h:"The government's own budget", viz:"trio", p:{ items:[{e:"🏗️",t:"Spending",s:"Health, schools, defence, pensions"},{e:"🧾",t:"Taxation",s:"What it collects"}] }, steps:[
    { t:"{Fiscal policy} is the government's use of spending and taxation to steer the economy.", v:2 },
    { t:"Spend more or tax less, and the economy gets a push. Do the reverse, and it slows.", v:2 } ]},
  { h:"This year's gap", viz:"rows", p:{ rows:[{l:"Tax revenue",v:"$1,000bn",s:1},{l:"Spending",v:"$1,100bn",s:1},{l:"Budget deficit",v:"$100bn",s:2,k:"gold"}] }, steps:[
    { t:"Say tax revenue is $1,000 billion, and spending is $1,100 billion." },
    { t:"The gap is the {budget deficit}: $100 billion. It is funded by issuing government bonds." } ]},
  { h:"The running total", viz:"formula", p:{ f:"Debt-to-GDP = National debt ÷ GDP", sub:["$2,500bn","÷","$2,600bn","=","96%"] }, steps:[
    { t:"Add up all the past deficits, and you have the {national debt}. It is usually measured as a share of GDP." },
    { t:"$2,500 billion of debt, on GDP of $2,600 billion, is a ratio of about 96%." } ]},
  { h:"The trade-off", viz:"trio", p:{ rows:true, items:[{e:"✅",t:"Deficits support growth",s:"Especially in a downturn"},{e:"⚠️",t:"But they add interest costs",s:"A rising ratio worries lenders"}] }, steps:[
    { t:"Deficits support growth in a downturn." },
    { t:"But they add interest costs. And a rising debt-to-GDP ratio worries the lenders who buy the bonds." } ]},
  { h:"Two levers", viz:"trio", p:{ items:[{e:"🏛️",t:"Monetary policy",s:"The central bank: interest rates"},{e:"🏗️",t:"Fiscal policy",s:"The government: spending and tax"}] }, steps:[
    { t:"So there are two levers on the economy. Monetary policy belongs to the central bank." },
    { t:"Fiscal policy belongs to the government." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Fiscal policy: spending and taxation","Deficit: this year's gap. Debt: the running total","Two levers: monetary and fiscal"] }, steps:[
    { t:"Fiscal policy is what the government spends, taxes and borrows.", v:2 },
    { t:"Together with interest rates, it is how an economy is steered.", v:3 } ]}
]},

"16-5": { scenes:[
  { h:"The price of one currency in another", viz:"swap", p:{ a:{e:"💷",l:"£1"}, b:{e:"💵",l:"$1.25"} }, steps:[
    { t:"An {exchange rate} is the price of one currency in terms of another." },
    { t:"£1 = $1.25 means that one pound buys 1.25 dollars.", say:"One pound equals one dollar twenty-five. That means one pound buys 1.25 dollars." } ]},
  { h:"Converting", viz:"formula", p:{ f:"Dollars = Pounds × Exchange rate", sub:["£200","×","1.25","=","$250"] }, steps:[
    { t:"To turn pounds into dollars, multiply by the rate. £200 is $250.", say:"To turn pounds into dollars, multiply by the rate. 200 pounds is 250 dollars." },
    { t:"To go the other way, divide. $500 is £400.", say:"To go the other way, divide. 500 dollars is 400 pounds." } ]},
  { h:"What makes a currency stronger", viz:"trio", p:{ items:[{e:"📈",t:"Higher rates",s:"Savers want it"},{e:"🚢",t:"Strong exports",s:"Buyers need it"},{e:"🤝",t:"Confidence",s:"Investors trust it"}] }, steps:[
    { t:"A currency strengthens, or appreciates, when demand for it rises.", v:3 },
    { t:"Higher interest rates, strong exports and investor confidence all pull money in.", v:3 } ]},
  { h:"When the pound falls", viz:"rows", p:{ rows:[{l:"The pound",v:"$1.25 → $1.10",s:1,k:"coral"},{l:"£400 flight, for an American",v:"$500 → $440",s:2,k:"green"},{l:"$1,000 laptop, for a Briton",v:"£800 → £909",s:3,k:"coral"}] }, steps:[
    { t:"Say the pound falls from $1.25 to $1.10.", say:"Say the pound falls from one dollar twenty-five to one dollar ten." },
    { t:"A £400 flight now costs an American $440 instead of $500. British exports get cheaper.", say:"A 400 pound flight now costs an American 440 dollars instead of 500. British exports get cheaper." },
    { t:"But a $1,000 laptop now costs a British buyer £909 instead of £800. Imports get dearer, which pushes up inflation.", say:"But a 1,000 dollar laptop now costs a British buyer 909 pounds instead of 800. Imports get dearer, which pushes up inflation." } ]},
  { h:"The short version", viz:"recap", p:{ points:["An exchange rate is a price","Weaker currency: dearer imports, cheaper exports","Companies hedge with forwards and swaps"] }, steps:[
    { t:"A weaker currency makes imports dearer and exports cheaper.", v:2 },
    { t:"Companies and investors hedge that risk with forwards and swaps.", v:3 } ]}
]},

"16-6": { scenes:[
  { h:"Who counts as unemployed", viz:"formula", p:{ f:"Unemployment rate = Unemployed ÷ Labour force", sub:["1.32m","÷","33m","=","4%"] }, steps:[
    { t:"The {unemployment rate} is the share of people who want work and cannot find it." },
    { t:"1.32 million unemployed, in a labour force of 33 million, is 4%." } ]},
  { h:"A tight market", viz:"flow", p:{ nodes:[{e:"👷",t:"Low unemployment",d:"Employers compete for workers"},{e:"💵",t:"Wages rise",d:"To attract and keep people"},{e:"🔥",t:"Inflation risk",d:"Higher pay can push up prices",k:"coral"}] }, steps:[
    { t:"Low unemployment means a tight labour market. Employers compete for workers, so wages rise.", v:2 },
    { t:"Higher wages can feed inflation. That is why central banks watch pay growth so closely.", v:3 } ]},
  { h:"Are workers better off?", viz:"split", p:{ total:{l:"Wage growth",v:6}, eat:{l:"Inflation",v:4}, left:{l:"Real wages",v:2} }, steps:[
    { t:"What matters to workers is real wages: pay growth minus inflation. Say wages grow by 6%." },
    { t:"Inflation is 4%." },
    { t:"Real wages are up about 2%. Workers are genuinely better off." } ]},
  { h:"A slack market", viz:"split", p:{ total:{l:"Wage growth",v:2}, eat:{l:"Inflation",v:3}, left:{l:"Real wages",v:-1} }, steps:[
    { t:"Now a slack market. Unemployment is 8%, and wages grow by just 2%." },
    { t:"Inflation is 3%." },
    { t:"Real wages are falling. Here the central bank is more likely to cut rates." } ]},
  { h:"Beyond the headline", viz:"trio", p:{ rows:true, items:[{e:"📊",t:"Unemployment rate",s:"Wants work, cannot find it"},{e:"🚶",t:"Participation",s:"Share of adults in work or seeking it"}] }, steps:[
    { t:"The headline rate is not the whole story." },
    { t:"Participation, the share of adults who are working or looking for work, matters just as much." } ]},
  { h:"The short version", viz:"recap", p:{ points:["Unemployment: want work, cannot find it","Tight market: wages rise, inflation risk","Real wages = pay growth − inflation"] }, steps:[
    { t:"The labour market is where inflation gets personal.", v:2 },
    { t:"Watch real wages to see who is actually better off.", v:3 } ]}
]}
};
// Narration timings: for each voice and lesson, the length of the audio file and [start, end] seconds of every step.
const NARR = {"alice":{"1-1":{"d":87.89,"cues":[[[0.25,5.11],[5.51,11.08],[11.48,20.25]],[[21.0,27.13],[27.53,33.08]],[[33.83,38.84],[39.24,45.59]],[[46.34,51.86],[52.26,58.6]],[[59.35,64.52],[64.92,75.96]],[[76.71,81.81],[82.21,87.39]]]},"1-2":{"d":85.12,"cues":[[[0.25,3.54],[3.94,12.43]],[[13.18,16.02],[16.42,21.99]],[[22.74,29.9]],[[30.65,38.08],[38.48,48.59]],[[49.34,58.06],[58.46,64.2]],[[64.95,70.03],[70.43,73.22]],[[73.97,78.54],[78.94,84.62]]]},"1-3":{"d":86.33,"cues":[[[0.25,4.38],[4.78,7.58]],[[8.33,13.75],[14.15,21.99]],[[22.74,27.18],[27.58,40.38]],[[41.13,44.37],[44.77,46.71]],[[47.46,53.27],[53.67,60.74]],[[61.49,68.88]],[[69.63,76.25],[76.65,85.83]]]},"1-4":{"d":87.07,"cues":[[[0.25,5.02],[5.42,12.03]],[[12.78,17.71],[18.11,23.77]],[[24.52,28.42],[28.82,37.03]],[[37.78,42.73],[43.13,50.69]],[[51.44,55.6],[56.0,66.02]],[[66.77,75.47]],[[76.22,82.68],[83.08,86.57]]]},"1-5":{"d":72.88,"cues":[[[0.25,3.49],[3.89,7.11]],[[7.86,11.24],[11.64,16.63]],[[17.38,22.85],[23.25,31.15]],[[31.9,38.92]],[[39.67,47.97],[48.37,53.92]],[[54.67,61.93],[62.33,65.51]],[[66.26,69.41],[69.81,72.38]]]},"2-1":{"d":73.12,"cues":[[[0.25,3.87],[4.27,10.12]],[[10.87,18.06],[18.46,24.7]],[[25.45,28.82],[29.22,38.46],[38.86,43.84]],[[44.59,49.25]],[[50.0,53.45],[53.85,64.5]],[[65.25,69.83],[70.23,72.62]]]},"2-2":{"d":56.49,"cues":[[[0.25,4.76],[5.16,9.58]],[[10.33,14.42],[14.82,21.22]],[[21.97,27.01],[27.41,29.37],[29.77,33.2]],[[33.95,37.73]],[[38.48,43.73],[44.13,48.83]],[[49.58,53.38],[53.78,55.99]]]},"2-3":{"d":66.54,"cues":[[[0.25,5.06],[5.46,9.82]],[[10.57,16.3],[16.7,22.45]],[[23.2,30.78],[31.18,33.92],[34.32,36.87]],[[37.62,42.53],[42.93,49.09]],[[49.84,56.11]],[[56.86,60.11],[60.51,66.04]]]},"2-4":{"d":66.78,"cues":[[[0.25,3.64],[4.04,8.4]],[[9.15,14.87],[15.27,24.58]],[[25.33,32.64],[33.04,37.82],[38.22,43.65]],[[44.4,51.43],[51.83,56.54]],[[57.29,62.73],[63.13,66.28]]]},"2-5":{"d":60.91,"cues":[[[0.25,4.04],[4.44,7.18]],[[7.93,13.81],[14.21,18.56]],[[19.31,23.62],[24.02,29.52]],[[30.27,35.38],[35.78,45.3]],[[46.05,51.78]],[[52.53,55.73],[56.13,60.41]]]},"3-1":{"d":64.28,"cues":[[[0.25,4.18],[4.58,12.47]],[[13.22,18.2],[18.6,20.42]],[[21.17,24.4],[24.8,29.51],[29.91,36.97]],[[37.72,44.49],[44.89,49.45]],[[50.2,56.04]],[[56.79,59.36],[59.76,63.78]]]},"3-2":{"d":64.43,"cues":[[[0.25,5.06],[5.46,10.62]],[[11.37,17.42],[17.82,21.39]],[[22.14,25.73],[26.13,34.77],[35.17,39.64]],[[40.39,46.47],[46.87,50.78]],[[51.53,56.51]],[[57.26,60.11],[60.51,63.93]]]},"3-3":{"d":67.56,"cues":[[[0.25,4.57],[4.97,10.18]],[[10.93,15.32],[15.72,22.34]],[[23.09,27.67],[28.07,33.83]],[[34.58,42.68],[43.08,50.68]],[[51.43,56.36],[56.76,60.25]],[[61.0,64.11],[64.51,67.06]]]},"3-4":{"d":68.43,"cues":[[[0.25,5.59],[5.99,8.47]],[[9.22,16.53],[16.93,21.46]],[[22.21,29.01],[29.41,36.27]],[[37.02,41.03],[41.43,47.66],[48.06,51.54]],[[52.29,55.44],[55.84,59.53]],[[60.28,63.54],[63.94,67.93]]]},"3-5":{"d":81.61,"cues":[[[0.25,6.11],[6.51,11.24]],[[11.99,17.0],[17.4,26.91]],[[27.66,38.66],[39.06,47.08]],[[47.83,53.25],[53.65,57.64]],[[58.39,60.85],[61.25,70.26]],[[71.01,75.6],[76.0,81.11]]]},"4-1":{"d":75.48,"cues":[[[0.25,8.76],[9.16,18.11]],[[18.86,25.9],[26.3,31.58]],[[32.33,40.08],[40.48,50.49]],[[51.24,57.16],[57.56,62.97],[63.37,68.62]],[[69.37,72.39],[72.79,74.98]]]},"4-2":{"d":63.13,"cues":[[[0.25,9.07],[9.47,14.04],[14.44,19.43],[19.83,25.24]],[[25.99,28.77],[29.17,34.29]],[[35.04,43.6],[44.0,49.8]],[[50.55,55.06]],[[55.81,60.08],[60.48,62.63]]]},"4-3":{"d":64.78,"cues":[[[0.25,3.28],[3.68,8.31]],[[9.06,15.23],[15.63,21.86]],[[22.61,26.88],[27.28,33.06]],[[33.81,39.89],[40.29,46.94]],[[47.69,51.95],[52.35,55.74]],[[56.49,60.06],[60.46,64.28]]]},"4-4":{"d":69.42,"cues":[[[0.25,7.57],[7.97,15.66],[16.06,23.49]],[[24.24,33.16],[33.56,39.56]],[[40.31,44.42],[44.82,52.13]],[[52.88,56.7],[57.1,60.8]],[[61.55,65.2],[65.6,68.92]]]},"4-5":{"d":68.17,"cues":[[[0.25,5.98],[6.38,15.45]],[[16.2,21.99],[22.39,27.31]],[[28.06,35.02],[35.42,40.55]],[[41.3,44.65],[45.05,51.0]],[[51.75,60.26]],[[61.01,64.49],[64.89,67.67]]]},"4-6":{"d":59.17,"cues":[[[0.25,3.55],[3.95,9.78]],[[10.53,14.94],[15.34,19.96],[20.36,25.64]],[[26.39,29.43],[29.83,32.95]],[[33.7,41.41],[41.81,51.93]],[[52.68,55.24],[55.64,58.67]]]},"5-1":{"d":73.8,"cues":[[[0.25,7.48],[7.88,12.24],[12.64,16.34]],[[17.09,23.23],[23.63,27.65]],[[28.4,40.46],[40.86,46.28],[46.68,53.34]],[[54.09,60.64],[61.04,66.64]],[[67.39,73.3]]]},"5-2":{"d":87.09,"cues":[[[0.25,5.84],[6.24,11.48]],[[12.23,16.64],[17.04,23.51],[23.91,28.56]],[[29.31,35.4],[35.8,38.73],[39.13,50.34]],[[51.09,56.31],[56.71,65.36],[65.76,72.55]],[[73.3,78.75]],[[79.5,83.08],[83.48,86.59]]]},"5-3":{"d":67.92,"cues":[[[0.25,7.47],[7.87,14.07]],[[14.82,20.88],[21.28,26.37],[26.77,32.06]],[[32.81,39.78],[40.18,45.63]],[[46.38,50.27],[50.67,59.84]],[[60.59,63.56],[63.96,67.42]]]},"5-4":{"d":80.24,"cues":[[[0.25,6.68],[7.08,8.89],[9.29,12.46]],[[13.21,17.02],[17.42,27.63]],[[28.38,39.97],[40.37,53.27]],[[54.02,58.63],[59.03,67.67]],[[68.42,72.89]],[[73.64,77.45],[77.85,79.74]]]},"5-5":{"d":77.96,"cues":[[[0.25,8.32],[8.72,17.39],[17.79,24.71]],[[25.46,29.23],[29.63,33.76],[34.16,42.4],[42.8,48.09]],[[48.84,52.79],[53.19,59.82]],[[60.57,66.54],[66.94,70.07]],[[70.82,74.71],[75.11,77.46]]]},"5-6":{"d":65.87,"cues":[[[0.25,4.51],[4.91,8.72]],[[9.47,16.97],[17.37,21.06]],[[21.81,27.6],[28.0,33.29],[33.69,37.73]],[[38.48,42.88],[43.28,47.96]],[[48.71,53.86],[54.26,58.43]],[[59.18,61.94],[62.34,65.37]]]},"5-7":{"d":89.36,"cues":[[[0.25,4.31],[4.71,11.54]],[[12.29,18.88],[19.28,22.1]],[[22.85,30.24],[30.64,40.7]],[[41.45,49.71],[50.11,59.1],[59.5,63.64]],[[64.39,68.8],[69.2,74.75],[75.15,81.0]],[[81.75,85.81],[86.21,88.86]]]},"5-8":{"d":78.01,"cues":[[[0.25,7.29],[7.69,20.32]],[[21.07,25.23],[25.63,34.22]],[[34.97,40.31],[40.71,49.46]],[[50.21,55.91],[56.31,61.89]],[[62.64,70.1]],[[70.85,74.84],[75.24,77.51]]]},"6-1":{"d":66.25,"cues":[[[0.25,4.19],[4.59,11.41]],[[12.16,18.36],[18.76,27.42]],[[28.17,33.51],[33.91,35.53],[35.93,44.02]],[[44.77,49.09],[49.49,56.78]],[[57.53,60.84],[61.24,65.75]]]},"6-2":{"d":71.71,"cues":[[[0.25,9.76],[10.16,16.01]],[[16.76,19.79],[20.19,28.11],[28.51,35.09]],[[35.84,41.45],[41.85,51.92]],[[52.67,56.59],[56.99,61.95]],[[62.7,66.42],[66.82,71.21]]]},"6-3":{"d":62.5,"cues":[[[0.25,7.68],[8.08,15.88]],[[16.63,21.38],[21.78,27.07]],[[27.82,30.37],[30.77,35.82],[36.22,44.24]],[[44.99,49.11],[49.51,54.08]],[[54.83,58.02],[58.42,62.0]]]},"6-4":{"d":66.3,"cues":[[[0.25,9.08],[9.48,15.63]],[[16.38,21.59],[21.99,26.02]],[[26.77,29.57],[29.97,35.98]],[[36.73,42.22],[42.62,45.64],[46.04,51.81]],[[52.56,57.22]],[[57.97,62.96],[63.36,65.8]]]},"6-5":{"d":71.17,"cues":[[[0.25,9.99],[10.39,22.8]],[[23.55,29.21],[29.61,33.31]],[[34.06,39.0],[39.4,45.52],[45.92,52.58]],[[53.33,58.66],[59.06,62.0]],[[62.75,67.61],[68.01,70.67]]]},"6-6":{"d":78.77,"cues":[[[0.25,8.92],[9.32,18.14]],[[18.89,26.12],[26.52,30.79]],[[31.54,34.89],[35.29,39.07]],[[39.82,50.22],[50.62,56.55]],[[57.3,64.91]],[[65.66,72.9],[73.3,78.27]]]},"6-7":{"d":75.56,"cues":[[[0.25,5.81],[6.21,11.75]],[[12.5,20.49],[20.89,29.14]],[[29.89,36.91],[37.31,46.44]],[[47.19,53.54],[53.94,58.5]],[[59.25,65.52],[65.92,68.56]],[[69.31,72.47],[72.87,75.06]]]},"7-1":{"d":50.89,"cues":[[[0.25,3.02],[3.42,10.53]],[[11.28,15.94],[16.34,19.98]],[[20.73,24.41],[24.81,28.8],[29.2,32.79]],[[33.54,36.46],[36.86,42.96]],[[43.71,45.59],[45.99,50.39]]]},"7-2":{"d":66.08,"cues":[[[0.25,7.48],[7.88,15.38]],[[16.13,19.72],[20.12,26.1]],[[26.85,32.89],[33.29,39.73]],[[40.48,45.31],[45.71,50.73]],[[51.48,56.82]],[[57.57,61.13],[61.53,65.58]]]},"7-3":{"d":55.19,"cues":[[[0.25,5.45],[5.85,10.52]],[[11.27,13.88],[14.28,19.49]],[[20.24,23.72],[24.12,28.24],[28.64,32.32]],[[33.07,38.89],[39.29,46.09]],[[46.84,49.46],[49.86,54.69]]]},"7-4":{"d":53.13,"cues":[[[0.25,7.32],[7.72,11.51]],[[12.26,16.79],[17.19,21.48]],[[22.23,24.97],[25.37,27.55],[27.95,34.38]],[[35.13,39.77],[40.17,45.63]],[[46.38,48.65],[49.05,52.63]]]},"7-5":{"d":66.53,"cues":[[[0.25,8.79],[9.19,17.45]],[[18.2,23.99],[24.39,27.79]],[[28.54,39.82],[40.22,43.07]],[[43.82,46.79],[47.19,56.49]],[[57.24,61.18],[61.58,66.03]]]},"7-6":{"d":60.23,"cues":[[[0.25,6.36],[6.76,16.26]],[[17.01,20.63],[21.03,24.0]],[[24.75,27.49],[27.89,38.43]],[[39.18,44.63],[45.03,51.48]],[[52.23,55.2],[55.6,59.73]]]},"7-7":{"d":61.61,"cues":[[[0.25,6.03],[6.43,9.78]],[[10.53,14.23],[14.63,18.98]],[[19.73,25.71],[26.11,29.2],[29.6,35.51]],[[36.26,41.0],[41.4,43.55]],[[44.3,48.74],[49.14,53.07]],[[53.82,56.58],[56.98,61.11]]]},"8-1":{"d":64.84,"cues":[[[0.25,7.15],[7.55,12.17]],[[12.92,16.98],[17.38,22.47],[22.87,26.17]],[[26.92,36.93],[37.33,42.39],[42.79,45.14]],[[45.89,49.65],[50.05,54.52]],[[55.27,60.7],[61.1,64.34]]]},"8-2":{"d":63.66,"cues":[[[0.25,7.43],[7.83,13.41]],[[14.16,20.88],[21.28,28.56]],[[29.31,36.74],[37.14,40.86]],[[41.61,43.93],[44.33,49.37]],[[50.12,55.9]],[[56.65,59.92],[60.32,63.16]]]},"8-3":{"d":72.15,"cues":[[[0.25,8.73],[9.13,15.07]],[[15.82,20.81],[21.21,29.06],[29.46,38.14]],[[38.89,44.42],[44.82,49.62]],[[50.37,58.61]],[[59.36,64.36],[64.76,71.65]]]},"8-4":{"d":51.68,"cues":[[[0.25,4.43],[4.83,16.36]],[[17.11,24.02],[24.42,30.52]],[[31.27,36.6],[37.0,38.87]],[[39.62,43.19]],[[43.94,47.27],[47.67,51.18]]]},"8-5":{"d":72.4,"cues":[[[0.25,6.1],[6.5,14.07]],[[14.82,24.47],[24.87,36.83]],[[37.58,40.58],[40.98,44.8],[45.2,54.1]],[[54.85,61.12],[61.52,64.39]],[[65.14,68.71],[69.11,71.9]]]},"8-6":{"d":63.11,"cues":[[[0.25,9.19],[9.59,15.58]],[[16.33,20.41],[20.81,28.94]],[[29.69,34.68],[35.08,39.48]],[[40.23,45.39],[45.79,53.65]],[[54.4,59.81],[60.21,62.61]]]},"8-7":{"d":65.51,"cues":[[[0.25,7.01],[7.41,12.16]],[[12.91,15.45],[15.85,18.94],[19.34,25.27]],[[26.02,31.91],[32.31,40.28],[40.68,44.66]],[[45.41,50.38],[50.78,55.94]],[[56.69,61.19],[61.59,65.01]]]},"9-1":{"d":63.03,"cues":[[[0.25,8.47],[8.87,16.0]],[[16.75,22.54],[22.94,26.28],[26.68,32.77]],[[33.52,37.69],[38.09,40.86]],[[41.61,49.18],[49.58,54.12]],[[54.87,57.51],[57.91,62.53]]]},"9-2":{"d":72.18,"cues":[[[0.25,5.47],[5.87,13.39]],[[14.14,19.48],[19.88,26.58]],[[27.33,31.29],[31.69,35.78],[36.18,41.05]],[[41.8,50.37],[50.77,53.53],[53.93,62.12]],[[62.87,67.09],[67.49,71.68]]]},"9-3":{"d":70.13,"cues":[[[0.25,7.75],[8.15,10.71],[11.11,13.38]],[[14.13,21.69],[22.09,25.93],[26.33,31.3]],[[32.05,38.08],[38.48,42.52]],[[43.27,47.36],[47.76,52.28]],[[53.03,61.59]],[[62.34,65.84],[66.24,69.63]]]},"9-4":{"d":74.93,"cues":[[[0.25,9.2],[9.6,15.52]],[[16.27,22.98],[23.38,25.44],[25.84,33.1]],[[33.85,39.45],[39.85,45.95]],[[46.7,50.2],[50.6,54.19]],[[54.94,60.36],[60.76,66.19]],[[66.94,70.31],[70.71,74.43]]]},"9-5":{"d":73.96,"cues":[[[0.25,10.4],[10.8,19.86]],[[20.61,27.36],[27.76,33.93]],[[34.68,38.78],[39.18,43.47]],[[44.22,50.16],[50.56,53.01],[53.41,56.79]],[[57.54,65.05]],[[65.8,68.93],[69.33,73.46]]]},"9-6":{"d":84.38,"cues":[[[0.25,3.67],[4.07,12.21]],[[12.96,22.93],[23.33,28.16]],[[28.91,34.97],[35.37,43.92]],[[44.67,54.75],[55.15,59.86]],[[60.61,70.4],[70.8,75.68]],[[76.43,79.6],[80.0,83.88]]]},"9-7":{"d":67.65,"cues":[[[0.25,4.46],[4.86,9.69]],[[10.44,17.31],[17.71,21.87]],[[22.62,30.05],[30.45,37.14],[37.54,40.33],[40.73,49.58]],[[50.33,52.56],[52.96,57.72]],[[58.47,62.75],[63.15,67.15]]]},"10-1":{"d":69.68,"cues":[[[0.25,4.62],[5.02,8.9]],[[9.65,17.21],[17.61,22.57]],[[23.32,33.71],[34.11,40.75]],[[41.5,44.61],[45.01,50.79]],[[51.54,60.73]],[[61.48,64.94],[65.34,69.18]]]},"10-2":{"d":84.79,"cues":[[[0.25,12.53],[12.93,21.29],[21.69,26.89]],[[27.64,32.17],[32.57,35.73]],[[36.48,47.09],[47.49,53.58]],[[54.33,57.45],[57.85,65.78]],[[66.53,72.36]],[[73.11,77.62],[78.02,84.29]]]},"10-3":{"d":67.93,"cues":[[[0.25,8.29],[8.69,13.17]],[[13.92,18.01],[18.41,25.96]],[[26.71,32.38],[32.78,36.83]],[[37.58,41.85],[42.25,45.31],[45.71,53.15]],[[53.9,59.37]],[[60.12,63.85],[64.25,67.43]]]},"10-4":{"d":91.35,"cues":[[[0.25,7.87],[8.27,13.22]],[[13.97,28.23],[28.63,31.96],[32.36,37.38]],[[38.13,47.29],[47.69,59.39]],[[60.14,66.17],[66.57,73.95]],[[74.7,77.32],[77.72,81.17]],[[81.92,87.48],[87.88,90.85]]]},"10-5":{"d":67.38,"cues":[[[0.25,8.62],[9.02,15.61]],[[16.36,19.89],[20.29,26.79]],[[27.54,29.58],[29.98,38.55]],[[39.3,42.77],[43.17,48.67]],[[49.42,55.8]],[[56.55,61.31],[61.71,66.88]]]},"10-6":{"d":68.26,"cues":[[[0.25,7.0],[7.4,10.41]],[[11.16,14.8],[15.2,24.3]],[[25.05,34.31],[34.71,38.38],[38.78,44.59]],[[45.34,51.66],[52.06,59.36]],[[60.11,63.05],[63.45,67.76]]]},"11-1":{"d":54.94,"cues":[[[0.25,9.34],[9.74,16.19]],[[16.94,22.79],[23.19,25.89]],[[26.64,31.23],[31.63,36.56]],[[37.31,40.21],[40.61,46.61]],[[47.36,50.59],[50.99,54.44]]]},"11-2":{"d":72.94,"cues":[[[0.25,7.04],[7.44,13.6]],[[14.35,17.27],[17.67,21.37],[21.77,30.36]],[[31.11,34.5],[34.9,43.39]],[[44.14,50.04],[50.44,56.27]],[[57.02,63.54]],[[64.29,68.05],[68.45,72.44]]]},"11-3":{"d":67.65,"cues":[[[0.25,7.19],[7.59,10.61]],[[11.36,16.61],[17.01,23.93],[24.33,28.48]],[[29.23,32.47],[32.87,38.27],[38.67,44.47]],[[45.22,50.19],[50.59,57.31]],[[58.06,62.26],[62.66,67.15]]]},"11-4":{"d":66.66,"cues":[[[0.25,9.11],[9.51,14.5],[14.9,18.27]],[[19.02,24.8],[25.2,30.87]],[[31.62,34.01],[34.41,39.65]],[[40.4,45.18]],[[45.93,51.89],[52.29,57.9]],[[58.65,63.46],[63.86,66.16]]]},"11-5":{"d":91.57,"cues":[[[0.25,5.88],[6.28,13.02]],[[13.77,18.45],[18.85,24.04]],[[24.79,34.99],[35.39,38.34],[38.74,46.6]],[[47.35,52.68],[53.08,57.6],[58.0,65.75]],[[66.5,72.69],[73.09,82.8]],[[83.55,87.36],[87.76,91.07]]]},"16-1":{"d":82.31,"cues":[[[0.25,5.22],[5.62,12.02]],[[12.77,21.61]],[[22.36,28.46],[28.86,31.99]],[[32.74,37.71],[38.11,43.87]],[[44.62,48.21],[48.61,55.24],[55.64,62.97]],[[63.72,72.1]],[[72.85,77.02],[77.42,81.81]]]},"16-2":{"d":63.71,"cues":[[[0.25,7.78],[8.18,17.19]],[[17.94,20.58],[20.98,26.37]],[[27.12,31.92],[32.32,37.47]],[[38.22,45.35],[45.75,51.76]],[[52.51,58.52],[58.92,63.21]]]},"16-3":{"d":66.07,"cues":[[[0.25,10.44],[10.84,18.24]],[[18.99,22.68],[23.08,28.58]],[[29.33,34.29],[34.69,39.62]],[[40.37,47.71],[48.11,57.33]],[[58.08,62.02],[62.42,65.57]]]},"16-4":{"d":73.5,"cues":[[[0.25,5.73],[6.13,12.12]],[[12.87,19.18],[19.58,27.21]],[[27.96,35.7],[36.1,44.7]],[[45.45,47.93],[48.33,55.43]],[[56.18,61.37],[61.77,64.34]],[[65.09,69.11],[69.51,73.0]]]},"16-5":{"d":69.14,"cues":[[[0.25,4.44],[4.84,11.14]],[[11.89,18.13],[18.53,23.77]],[[24.52,29.18],[29.58,34.76]],[[35.51,39.46],[39.86,48.12],[48.52,58.83]],[[59.58,64.15],[64.55,68.64]]]},"16-6":{"d":74.19,"cues":[[[0.25,5.48],[5.88,12.57]],[[13.32,20.23],[20.63,26.72]],[[27.47,35.11],[35.51,37.3],[37.7,42.39]],[[43.14,49.01],[49.41,51.43],[51.83,56.57]],[[57.32,59.57],[59.97,66.06]],[[66.81,70.06],[70.46,73.69]]]}}};

// ===================== Brokie 0.2 / 0.3 additions =====================
// ---------- Haptics: sent to the native shell; silent in a browser ----------
let hapticAt=0;
function haptic(kind){
  if(S.haptics===false) return; const now=performance.now(); if(kind==="select" && now-hapticAt<45) return; hapticAt=now;
  try{ if(window.BrokieNative&&BrokieNative.haptic) BrokieNative.haptic(kind); }catch(e){}
}
appEl.addEventListener("click",e=>{ const t=e.target.closest&&e.target.closest(".opt,[data-tab],.choice,.chip,.node,.stat,.pack,.seg button"); if(t && !t.closest(".mt-opts")) haptic("select"); },true);

Object.assign(I, {
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.5"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5"/></svg>',
  stepBack:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 6.2v11.6a1 1 0 0 1-1.55.83L9.6 13.1a1.3 1.3 0 0 1 0-2.2l8.35-5.53a1 1 0 0 1 1.55.83Z"/><rect x="4.5" y="5" width="3" height="14" rx="1.5"/></svg>',
  stepFwd:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 6.2v11.6a1 1 0 0 0 1.55.83l8.35-5.53a1.3 1.3 0 0 0 0-2.2L6.05 5.37a1 1 0 0 0-1.55.83Z"/><rect x="16.5" y="5" width="3" height="14" rx="1.5"/></svg>',
  sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11"/></svg>',
  mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>'
});

// ---------- Formulas: typeset from the plain strings in the glossary ----------
// "Gross margin = Gross profit ÷ Revenue" becomes a label, an equals sign and a stacked fraction of two name chips.
function fxTokens(s){
  const out=[]; let word="";
  const flush=()=>{ const w=word.trim(); word=""; if(!w) return; out.push(/^[\d][\d.,%]*$/.test(w)?{k:"num",v:w}:{k:"name",v:w}); };
  for(const ch of s){ if("×÷+−^(),".includes(ch)){ flush(); out.push({k:"op",v:ch}); } else word+=ch; }
  flush(); return out;
}
function fxExpr(tokens){
  let i=0;
  const peek=()=>tokens[i], eat=()=>tokens[i++], isOp=(t,v)=>!!t&&t.k==="op"&&t.v===v;
  const strip=x=>x.inner!=null?x.inner:x.h;
  const op=v=>`<span class="fo">${v}</span>`;
  function expr(){ let h=term(); while(isOp(peek(),"+")||isOp(peek(),"−")){ h+=op(eat().v)+term(); } return h; }
  function term(){ let left=factor(); while(isOp(peek(),"×")||isOp(peek(),"÷")){ const o=eat().v, right=factor(); left = o==="÷" ? {h:`<span class="frac"><span>${strip(left)}</span><i></i><span>${strip(right)}</span></span>`} : {h:left.h+op("×")+right.h}; } return left.h; }
  function factor(){ let b=base(); if(isOp(peek(),"^")){ eat(); const e=base(); b={h:`<span class="fsup">${b.h}<sup>${strip(e)}</sup></span>`}; } return b; }
  function base(){ const t=eat(); if(!t) throw 0;
    if(t.k==="num") return {h:`<span class="fn">${esc(t.v)}</span>`};
    if(t.k==="name"){
      if(isOp(peek(),"(") && /^[a-z]+$/.test(t.v)){ eat(); const args=[expr()]; while(isOp(peek(),",")){ eat(); args.push(expr()); } if(!isOp(eat(),")")) throw 0;
        return {h:`<span class="fgrp"><span class="fv">${esc(t.v)}</span><span class="fp">(</span>${args.join(op(","))}<span class="fp">)</span></span>`}; }
      return {h:`<span class="fv">${esc(t.v)}</span>`}; }
    if(isOp(t,"(")){ const inner=expr(); if(!isOp(eat(),")")) throw 0; return {h:`<span class="fgrp"><span class="fp">(</span>${inner}<span class="fp">)</span></span>`, inner}; }
    if(isOp(t,"−")){ return {h:op("−")+base().h}; }
    throw 0; }
  const h=expr(); if(i<tokens.length) throw 0; return h;
}
function fxHTML(str){
  const m=str.match(/^(.*?)\s*(=|≈)\s*(.*)$/);
  const lhs=m?m[1]:"", eq=m?m[2]:"", rhs=m?m[3]:str;
  let body; try{ body=fxExpr(fxTokens(rhs)); }catch(e){ body=`<span>${esc(rhs)}</span>`; }
  return `<div class="fx" role="math" aria-label="${esc(str)}">${lhs?`<span class="fx-l">${esc(lhs)} <span class="fx-eq">${eq}</span></span>`:""}<span class="fx-r">${body}</span></div>`;
}

// ---------- Hearts: unlimited passes and the shop ----------
// In the iPhone app the shop is the App Store: prices come from Apple and Apple takes the payment
// (native.js -> BrokieNative.store -> StoreKit in AppDelegate.swift). The four product IDs below must match App Store Connect.
// In a browser there is no store: with DEMO on, a pack is granted free so the flow can be shown; with DEMO off the shop says it needs the app.
const PID="com.amirpousti.brokie.ios.hearts.";
const HEART_PACKS=[
  {id:"one",   pid:PID+"one",          n:1,   title:"1 heart",                sub:"Straight back into the lesson", price:"$0.49"},
  {id:"refill",pid:PID+"refill",       n:5,   title:"Full refill",            sub:"All 5 hearts",                  price:"$0.99", best:true},
  {id:"day",   pid:PID+"unlimited24h", h:24,  title:"Unlimited for 24 hours", sub:"No hearts lost for a day",      price:"$1.99"},
  {id:"week",  pid:PID+"unlimited7d",  h:168, title:"Unlimited for 7 days",   sub:"No hearts lost for a week",     price:"$3.99"}
];
const SHOP={ native:!!(window.BrokieNative&&BrokieNative.store), prices:{}, state:"idle", busy:null, tried:0 };
function unlimited(){ return !!(S.unlimitedUntil && S.unlimitedUntil>Date.now()); }
function fmtClock(ms){ const s=Math.max(0,Math.ceil(ms/1000)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; }
function fmtLeft(ms){ const m=Math.max(1,Math.ceil(ms/60000)), d=Math.floor(m/1440), h=Math.floor((m%1440)/60), mm=m%60; const days=`${d} day${d===1?"":"s"}`; return d?(h?`${days} ${h} h`:days):h?`${h} h ${mm} min`:`${mm} min`; }
// Gives a pack. Hearts that do not fit (a purchase approved later, when hearts are already full) are kept as spares and absorb the next losses.
function grantPack(p){
  if(p.n){ const room=Math.max(0,MAX_HEARTS-S.hearts), add=Math.min(p.n,room); if(add) gainHeart(add);
    const spare=p.n>=MAX_HEARTS ? (room?0:MAX_HEARTS) : p.n-add; if(spare>0) S.heartBank=(S.heartBank||0)+spare; }
  if(p.h){ S.unlimitedUntil=Math.max(Date.now(),S.unlimitedUntil||0)+p.h*3600*1000; S.hearts=MAX_HEARTS; S.heartLostAt=null; }
  save();
}
// Called by the native store for every paid transaction (straight after a purchase, or later for one that was waiting for approval).
// Each transaction is granted once; returning true lets the store mark it as delivered.
function onPurchased(pid,tx){
  const p=HEART_PACKS.find(x=>x.pid===pid); if(!p) return true;
  if(!Array.isArray(S.txDone)) S.txDone=[];
  if(tx && S.txDone.includes(tx)) return true;
  grantPack(p);
  if(tx){ S.txDone.push(tx); if(S.txDone.length>80) S.txDone.shift(); save(); }
  if(!SHOP.busy){ if(!L && (view.name==="main"||view.name==="stat")) render(); toast(p.h?"Unlimited hearts switched on":"Hearts topped up"); }
  return true;
}
async function loadShop(force){
  if(!SHOP.native || SHOP.state==="loading" || (SHOP.state==="ready" && !force)) return;
  SHOP.state="loading"; SHOP.tried=Date.now();
  let r=null; try{ r=await BrokieNative.store.products(HEART_PACKS.map(p=>p.pid)); }catch(e){}
  ((r&&r.products)||[]).forEach(x=>{ if(x&&x.id&&x.price) SHOP.prices[x.id]=x.price; });
  SHOP.state = HEART_PACKS.every(p=>SHOP.prices[p.pid]) ? "ready" : "failed";
  if(view.name==="stat" && view.k==="hearts" && !SHOP.busy) render();
}
function initShop(){ if(!SHOP.native) return; try{ BrokieNative.store.listen(onPurchased); }catch(e){} loadShop(); }
function shopVisit(){ if(SHOP.native && SHOP.state==="failed" && Date.now()-SHOP.tried>15000) loadShop(true); }
function packsHTML(){
  const un=unlimited(), full=S.hearts>=MAX_HEARTS;
  return HEART_PACKS.map(p=>{
    const off=!!(p.n && (un||full)), busy=SHOP.busy===p.id;
    const price=SHOP.native ? (SHOP.prices[p.pid] || (SHOP.state==="failed"?"–":"…")) : p.price;
    return `<button class="pack ${p.best&&!off?"best":""} ${off?"off":""}" data-pack="${p.id}"${busy?` aria-busy="true"`:""}><span class="pic">${p.h?"∞":`${p.n}`}${I.heart}</span><span class="grow"><b>${esc(p.title)}</b><span class="sub">${esc(off?(un?"You have unlimited hearts":"Your hearts are full"):p.sub)}</span></span><span class="price">${busy?"…":esc(price)}</span></button>`;
  }).join("");
}
function shopNote(){
  if(!SHOP.native) return DEMO ? "Demo. In the iPhone app these are App Store purchases; here nothing is charged." : "Purchases are only available in the iPhone app.";
  if(SHOP.state==="failed") return "The shop cannot be reached right now. Check your connection and open this page again.";
  return "One-off purchases, charged to your App Store account. Nothing renews. Hearts are free too: wait for them or practise.";
}
async function buyPack(id){
  const p=HEART_PACKS.find(x=>x.id===id); if(!p) return;
  if(p.n && (unlimited()||S.hearts>=MAX_HEARTS)){ toast(unlimited()?"You already have unlimited hearts":"Your hearts are already full"); return; }
  if(SHOP.native){
    if(SHOP.busy) return;
    if(!SHOP.prices[p.pid]){ toast("The shop cannot be reached right now"); loadShop(true); return; }
    SHOP.busy=id; render();
    let r=null; try{ r=await BrokieNative.store.buy(p.pid); }catch(e){}
    SHOP.busy=null;
    const st=r&&r.status;
    if(!L && (view.name==="main"||view.name==="stat")) render();
    if(st==="purchased"){ haptic("success"); toast(p.h?"Unlimited hearts switched on":"Hearts topped up"); }
    else if(st==="pending") toast("Waiting for approval. Your hearts arrive once it is approved.");
    else if(st!=="cancelled") toast("The purchase did not go through");
    return;
  }
  if(!DEMO){ toast("Purchases are only available in the iPhone app"); return; }
  overlay(`<div class="modal">${mascot("happy",84)}<h3>${esc(p.title)} · ${p.price}</h3><p>Demo: nothing is charged here. In the iPhone app this is an App Store purchase.</p><div class="stack"><button class="btn" id="packYes">Get it (demo)</button><button class="btn ghost" data-close>Not now</button></div></div>`,{centered:true});
  $("#packYes",appEl).onclick=()=>{ grantPack(p); closeOverlay(); render(); haptic("success"); toast(p.h?"Unlimited hearts switched on":"Hearts topped up"); };
}

// ---------- Pages behind the top bar: streak, level, hearts ----------
let pageTimer=0;
function calendarHTML(){
  const days=[]; for(let i=27;i>=0;i--) days.push(addDays(todayStr(),-i));
  const [y,m,d]=todayStr().split("-").map(Number); const todayDow=(new Date(y,m-1,d).getDay()+6)%7;
  const firstDow=(todayDow-27%7+7)%7; const wds=["M","T","W","T","F","S","S"]; const rot=[...wds.slice(firstDow),...wds.slice(0,firstDow)];
  return `<div class="cal">${rot.map(w=>`<div class="wd">${w}</div>`).join("")}${days.map(dd=>`<div class="d ${S.activeDays.includes(dd)?"on":S.frozenDays.includes(dd)?"frz":""} ${dd===todayStr()?"today":""}">${+dd.slice(8)}</div>`).join("")}</div>`;
}
function renderStat(){
  const k=view.k; let title="", body="";
  if(k==="streak"){
    const st=streak(), P=dailyPlan(), doneToday=S.activeDays.includes(todayStr());
    title="Streak";
    body=`<div class="page-hero"><div class="hero-ic" style="color:var(--flame)">${I.flame}</div><div class="bigstat" style="color:var(--flame)">${st}</div><h1>day streak</h1>
        <p>${st===0?"Finish one lesson today to start a streak.":doneToday?"Today is done. Come back tomorrow to keep it going.":"Finish a lesson today to keep it alive."}</p></div>
      <div class="card" style="margin-top:10px"><div class="row" style="justify-content:space-between"><span class="eyebrow">Today's goal</span><span class="eyebrow">${P.done}/${P.goal} lesson${P.goal===1?"":"s"}</span></div><div class="levelbar"><i style="width:${Math.min(100,Math.round(100*P.done/Math.max(1,P.goal)))}%;background:var(--green)"></i></div>
        ${doneToday?"":`<button class="btn" id="pgGo" style="margin-top:14px">Start today's lesson</button>`}</div>
      <div class="card" style="margin-top:12px"><div class="eyebrow">Last 4 weeks</div>${calendarHTML()}</div>
      <div class="card" style="margin-top:12px"><div class="howrow"><span class="ic">${I.snow}</span><div><b>Streak freezes: ${S.freezes||0}</b><span>A freeze covers one missed day. You earn one each time you pass a course exam.</span></div></div></div>`;
  } else if(k==="xp"){
    const lv=level(), cur=LEVELS[lv], nxt=LEVELS[lv+1]; const pct=nxt?Math.round(100*(S.xp-cur[1])/(nxt[1]-cur[1])):100;
    title="Career level";
    body=`<div class="page-hero"><div class="hero-ic" style="color:var(--gold-ink)">${I.bolt}</div><div class="bigstat" style="color:var(--gold-ink)">${fmtN(S.xp)}</div><h1>XP · ${cur[0]}</h1><p>${nxt?`${fmtN(nxt[1]-S.xp)} XP to ${nxt[0]}.`:"Top of the ladder. Someone call the board."}</p></div>
      <div class="card" style="margin-top:10px"><div class="row" style="justify-content:space-between"><span class="eyebrow">${cur[0]}</span><span class="eyebrow">${nxt?nxt[0]:"Max"}</span></div><div class="levelbar"><i style="width:${pct}%"></i></div>
        <div class="ladder">${LEVELS.map((l,i)=>`<div class="rung ${i<lv?"done":i===lv?"now":""}"><span class="dot"></span><span class="name">${l[0]}</span><span class="xp">${fmtN(l[1])} XP</span></div>`).join("")}</div></div>
      <div class="card" style="margin-top:12px"><div class="eyebrow" style="margin-bottom:4px">How to earn XP</div>
        ${[["Finish a lesson",`+${XP.lesson}`,I.star],["Each answer right first time",`+${XP.perQ}`,I.check],["Clear a module checkpoint",`+${XP.checkpoint}`,I.trophy],["Quick 5 practice",`+${XP.quick}`,I.bolt],["Pass a course exam",`+${XP.examPass}`,I.crown]].map(r=>`<div class="howrow"><span class="ic">${r[2]}</span><div><b>${r[0]}</b></div><span class="amt">${r[1]} XP</span></div>`).join("")}</div>
      <button class="btn gold" id="pgShare" style="margin-top:14px">${I.share}<span>Share my level</span></button>`;
  } else {
    const un=unlimited(), full=S.hearts>=MAX_HEARTS;
    title="Hearts";
    body=`<div class="page-hero">${un?`<div class="bigstat" style="color:var(--coral)">∞</div><h1>Unlimited hearts</h1><p>Switched on until ${new Date(S.unlimitedUntil).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}. ${fmtLeft(S.unlimitedUntil-Date.now())} left.</p>`
        :`<div class="bighearts">${Array.from({length:MAX_HEARTS},(_,i)=>`<span class="${i<S.hearts?"":"lost"}">${I.heart}</span>`).join("")}</div><h1>${S.hearts} of ${MAX_HEARTS} hearts</h1><p>${full?`Full${S.heartBank>0?`, plus ${S.heartBank} spare`:""}. Go and spend them on a lesson.`:`Next heart in <b id="heartTimer">${fmtClock(nextHeartIn())}</b>`}</p>`}</div>
      <div class="card" style="margin-top:10px"><div class="eyebrow" style="margin-bottom:4px">How hearts work</div>
        <div class="howrow"><span class="ic">${I.x}</span><div><b>A wrong answer costs one</b><span>Only in lessons and checkpoints. Practice and exams never take hearts.</span></div></div>
        <div class="howrow"><span class="ic">${I.refresh}</span><div><b>One comes back every 30 minutes</b><span>Up to ${MAX_HEARTS}.</span></div></div>
        <div class="howrow"><span class="ic">${I.bolt}</span><div><b>Practice wins one back</b><span>Finish a Quick 5 or review your mistakes.</span></div></div>
        ${!un&&!full?`<button class="btn ghost" id="pgPractice" style="margin-top:10px">Practise to earn a heart</button>`:""}</div>
      <div class="section-h" style="margin:22px 0 10px">Get more hearts</div>
      <div class="stack">${packsHTML()}</div>
      <p class="disclaimer" style="margin-top:14px">${shopNote()}</p>`;
  }
  setTimeout(()=>{
    const b=$("#pgBack",appEl); if(b) b.onclick=()=>{ navHint="pop"; go("main"); };
    const g=$("#pgGo",appEl); if(g) g.onclick=()=>{ tab="daily"; navHint="pop"; go("main"); };
    const s=$("#pgShare",appEl); if(s) s.onclick=()=>go("share",{kind:"level"});
    const p=$("#pgPractice",appEl); if(p) p.onclick=()=>startSession("quick");
    $$("[data-pack]",appEl).forEach(x=>x.onclick=()=>buyPack(x.dataset.pack));
    if(k!=="streak" && k!=="xp") shopVisit();
    clearInterval(pageTimer);
    if($("#heartTimer",appEl)) pageTimer=setInterval(()=>{ const el=$("#heartTimer",appEl); if(!el){ clearInterval(pageTimer); return; } const ms=nextHeartIn(); if(ms<=0){ clearInterval(pageTimer); render(); } else el.textContent=fmtClock(ms); },1000);
  },0);
  return `<div class="subhead"><button class="iconbtn" id="pgBack" aria-label="Back">${I.back}</button><h2>${title}</h2></div><div class="screen pad" style="padding-top:2px">${body}</div>`;
}

// ---------- Dictionary: each term has its own page ----------
function renderTerm(){
  const g=findTerm(view.t||""); if(!g){ view={name:"main"}; tab="dict"; return renderMain(); }
  const u=unitByN(g.u), c=courseOfUnit(g.u), t=TIER[u.tier];
  const lesson = u.lessons[g.l-1] ? u.lessons[g.l-1].title : (u.soon[g.l-1-u.lessons.length] || "");
  const rel=DATA.glossary.filter(x=>x!==g && x.u===g.u && x.l===g.l).slice(0,8);
  setTimeout(()=>{
    const b=$("#pgBack",appEl); if(b) b.onclick=()=>{ tab="dict"; navHint="pop"; go("main"); };
    const lk=$("#termLearn",appEl); if(lk) lk.onclick=()=>jumpToLesson(g.u,g.l);
    $$("[data-rel]",appEl).forEach(x=>x.onclick=()=>{ navHint="push"; go("term",{t:x.dataset.rel}); });
  },0);
  return `<div class="subhead"><button class="iconbtn" id="pgBack" aria-label="Back to the Dictionary">${I.back}</button><h2>Dictionary</h2></div>
  <div class="screen pad" style="padding-top:2px">
    <div class="term-hero"><span class="pill" style="background:${t.c};color:#fff">${esc(c.short)}</span><h1>${esc(g.t)}</h1><p class="term-def">${esc(g.def)}</p></div>
    ${g.f?`<div class="term-card"><div class="eyebrow" style="margin-bottom:10px">Formula</div>${fxHTML(g.f)}</div>`:""}
    <div class="term-card"><div class="eyebrow" style="margin-bottom:6px">Example</div><div class="ex-line">${esc(g.ex)}</div></div>
    ${c.soon?`<p class="muted small" style="margin-top:14px">Taught in ${esc(c.title)}, which is coming soon.</p>`:`<button class="btn ghost" id="termLearn" style="margin-top:14px">${I.learn}<span>Learn it: Module ${moduleNo(g.u)}, Lesson ${g.l}${lesson?` · ${esc(lesson)}`:""}</span></button>`}
    ${rel.length?`<div class="section-h">Related terms</div><div class="rel">${rel.map(x=>`<button class="chip" data-rel="${esc(x.t)}">${esc(x.t)}</button>`).join("")}</div>`:""}
  </div>`;
}

// ---------- Story lessons: animated visuals, narrated or read ----------
const AUDIO_BASE="audio/";
const em=e=>`<span class="em">${e}</span>`;
const vtile=(o,s)=>`<div class="vt"${s!=null?` data-s="${s}"`:""}><div class="tile">${em(o.e)}</div><b>${esc(o.l)}</b></div>`;
const VIZ={
  swap:p=>`<div class="vz-swap">${vtile(p.a,1)}<div class="vz-arrows" data-s="2"><svg viewBox="0 0 80 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13h64M60 4l10 9-10 9"/><path d="M74 33H10M20 24l-10 9 10 9"/></svg></div>${vtile(p.b,1)}${p.x?`<div class="vz-x" data-s="3"><span class="vpill coral">✕ ${esc(p.x)}</span></div>`:""}</div>`,
  trio:p=>`<div class="vz-trio-wrap">${p.hero?`<div class="vhero" data-s="1">${em(p.hero.e)}<span class="tx"><b>${esc(p.hero.t)}</b><small>${esc(p.hero.s)}</small></span></div>`:""}<div class="vz-trio ${p.rows?"rows":""}">${p.items.map((it,i)=>`<div class="vc" data-s="${p.hero?2:i+1}"${p.hero?` data-d="${i*.25}"`:""}${p.dw?` data-dw="${p.dw[i]}"`:""}>${em(it.e)}${p.rows?`<span class="tx"><b>${esc(it.t)}</b><small>${esc(it.s)}</small></span>`:`<b>${esc(it.t)}</b><small>${esc(it.s)}</small>`}</div>`).join("")}</div></div>`,
  pay:p=>`<div class="vz-pay">${vtile(p.a)}<div class="vlane"><span class="vpill mv" data-s="1">${esc(p.amt)}</span><span class="vpill ${p.back?"green":"soft"} mv rtl" data-s="1" data-d=".7">${p.back?esc(p.back):em(p.b.e)}</span><div class="vtag2"><span class="vpill soft" data-s="2">${esc(p.tag||"")}</span></div></div>${vtile(p.b)}</div>`,
  tags:p=>`<div class="vz-tags">${p.items.map((it,i)=>`<div class="ptag ${i===p.pick?"pick":"dim"} ${it.v.length>5?"long":""}" data-s="1" data-d="${i*.15}">${em(it.e)}<small>${esc(it.l)}</small><span class="pv">${esc(it.v)}</span>${i===p.pick?`<span class="tick" data-s="2">${I.check}</span><span class="vpill green" data-s="2">${esc(p.note)}</span>`:""}</div>`).join("")}</div>`,
  jar:p=>`<div class="vz-jar"><div class="coin" data-s="1"><span class="vpill">${esc(p.amt)}</span></div>${mascot("happy",124)}<div class="later" data-s="2"><span class="vpill soft">📅 ${esc(p.later)}</span><span class="vpill green">${esc(p.still)}</span></div></div>`,
  count:p=>`<div class="vz-count ${p.k||""}">${em(p.e)}<small>${esc(p.label)}</small><div class="vnum" data-count="${p.from},${p.to}" data-cs="2" data-unit="${p.unit}">${fmtUnit(p.from,p.unit)}</div><div class="chips2"><span class="vpill soft">${esc(p.a)} · ${fmtUnit(p.from,p.unit)}</span><span class="vpill soft" data-s="2">${esc(p.b)} · ${fmtUnit(p.to,p.unit)}</span></div><span class="vpill ${p.k==="coral"?"coral":"green"} bdg" data-s="2" data-d=".5">${esc(p.badge)}</span>${p.tag?`<span class="vpill" data-s="3">${esc(p.tag)}</span>`:""}</div>`,
  grid:p=>`<div class="vz-grid"><span class="vpill">${esc(p.note)}</span><div class="g">${Array.from({length:p.n},(_,i)=>`<span class="${i>=p.n-p.lose?"gone":""}">${p.e}</span>`).join("")}</div><div class="chips2"><span class="vpill soft" data-s="1">${esc(p.cap)}</span><span class="vpill coral" data-s="2" data-d=".4">${esc(p.after)}</span></div></div>`,
  basket:p=>`<div class="vz-basket"><div class="its">${p.items.map((it,i)=>`<div class="it" data-s="1" data-d="${i*.14}">${em(it.e)}${esc(it.l)}</div>`).join("")}</div><div class="cmp" data-s="2"><div class="vbox"><small>${esc(p.a.l)}</small><b>${esc(p.a.v)}</b></div><span class="varrow">→</span><div class="vbox"><small>${esc(p.b.l)}</small><b>${esc(p.b.v)}</b></div></div><span class="vpill coral" data-s="2" data-d=".6">${esc(p.res)}</span></div>`,
  cover:p=>`<div class="vz-cover"><small class="eyebrow">The same weekly shop</small><div class="vnum" data-count="${p.from},${p.to}" data-cs="1" data-unit="${p.unit}">${fmtUnit(p.from,p.unit)}</div><span class="vpill coral" data-s="1" data-d=".9">${esc(p.badge)}</span><div class="cbar2" data-s="2" style="--w:${p.pct}%"><i>${esc(p.have)}<span>${p.pct}%</span></i></div><span class="vpill soft" data-s="2" data-d=".3">${esc(p.cap)}</span></div>`,
  recap:p=>`<div class="vz-recap">${p.points.map((t,i)=>`<div class="rc" data-s="${i+1}"><span class="tk">${I.check}</span><span>${esc(t)}</span></div>`).join("")}${p.end?`<div class="rc-end" data-s="${p.points.length+1}"><span class="vpill">${esc(p.end)}</span></div>`:""}</div>`,
  bars:p=>{ const H=150, base=p.base!=null?p.base:850, sc=H/(p.max-base);
    return `<div class="vz-bars">${p.bars.map(b=>`<div class="vbar" data-segs="${esc(JSON.stringify(b.segs.map(s=>[s.v,s.s])))}" data-unit="${p.unit}"><span class="tot"></span><div class="col">${b.segs.map((s,i)=>`<div class="bseg ${s.k||""} ${s.pulse?"pulse":""}" data-s="${s.s}" style="--h:${Math.max(6,Math.round((i===0?s.v-base:s.v)*sc))}px"></div>`).join("")}</div><span class="lb">${esc(b.l)}</span></div>`).join("")}${p.callout?`<div class="callout" data-s="1"><span class="vpill">${esc(p.callout)}</span></div>`:""}${p.note?`<div class="bnote" data-s="${p.ns||2}"><span class="vpill green">${esc(p.note)}</span></div>`:""}${p.cap?`<div class="vcap">${esc(p.cap)}</div>`:""}</div>`; },
  race:p=>{ const base=p.base||0; return `<div class="vz-race">${p.rows.map(r=>`<div class="rrow ${r.k||""}" data-s="${r.s}" style="--w:${Math.max(4,Math.round(100*(r.v-base)/(p.max-base)))}%"><div class="rl"><span>${esc(r.l)}</span><b data-count="0,${r.v}" data-cs="${r.s}" data-unit="${p.unit}" data-dur="1400">${fmtUnit(0,p.unit)}</b></div><div class="rtrack"><i></i></div></div>`).join("")}${p.cap?`<div class="vcap">${esc(p.cap)}</div>`:""}</div>`; },
  formula:p=>`<div class="vz-formula"><div data-s="1">${fxHTML(p.f)}</div><div class="sub" data-s="2">${p.sub.map((t,i)=>/^[×÷=+−]$/.test(t)?`<span class="o">${t}</span>`:`<span class="${i===p.sub.length-1?"res":""}">${esc(t)}</span>`).join("")}</div></div>`,
  choice:p=>`<div class="vz-tags vz-choice">${[p.a,p.b].map((o,i)=>`<div class="ptag ${i===p.pick?"pick":"dim"} ${o.t.length>7?"long":""}" data-s="1" data-d="${i*.25}"><small>${esc(o.s)}</small><span class="pv">${esc(o.t)}</span>${i===p.pick?`<span class="tick" data-s="2">${I.check}</span>`:""}</div>`).join(`<span class="or" data-s="1">or</span>`)}</div>`,
  timeline:p=>{ const fwd=p.dir==="fwd", box=(o,known)=>known?`<div class="vbox" data-s="1"><small>${esc(o.s)}</small><b>${esc(o.t)}</b></div>`:`<div class="vbox tgt" data-s="1"><small>${esc(o.s)}</small><b><span class="val" data-s="2" data-d=".9">${esc(o.t)}</span><span class="q">?</span></b></div>`;
    return `<div class="vz-time ${p.dir}"><div class="nodes">${box(p.a,fwd)}${box(p.b,!fwd)}</div><div class="axis" data-s="2"><span class="dot l"></span><span class="dot r"></span><span class="run"></span><span class="op"><span class="vpill ${fwd?"green":""}">${esc(p.op)}</span></span></div>${p.cap?`<div class="vcap">${esc(p.cap)}</div>`:""}</div>`; },
  rows:p=>`<div class="vz-rows ${p.rows.length>4?"tight":""}">${p.rows.map((r,i)=>`<div class="vrow ${r.k||""}" data-s="${r.s}" data-d="${r.s===1?i*.5:0}"><span>${esc(r.l)}</span><b>${esc(r.v)}</b></div>`).join("")}</div>`,
  split:p=>{ const mx=Math.max(p.total.v,p.eat.v), neg=p.left.v<0; return `<div class="vz-split"><div class="sp" data-s="1" style="--w:${100*p.total.v/mx}%"><div class="rl"><span>${esc(p.total.l)}</span><b>${p.total.v}%</b></div><div class="rtrack"><i></i></div></div><div class="sp eat" data-s="2" style="--w:${100*p.eat.v/mx}%"><div class="rl"><span>${esc(p.eat.l)}</span><b>${p.eat.v}%</b></div><div class="rtrack"><i></i></div></div><span class="vpill ${neg?"coral":"green"} res" data-s="3">${esc(p.left.l)} ≈ ${neg?"−":""}${Math.abs(p.left.v)}%</span>${p.notes?`<div class="chips2" style="justify-content:center">${p.notes.map((n,i)=>`<span class="vpill soft ${n.k}" data-s="4" data-d="${i*.5}">${esc(n.t)}</span>`).join("")}</div>`:""}</div>`; }
};

// Drag-to-explore visuals. Nothing is staged: the sliders drive the picture directly.
const vsl=(id,label,min,max,val,suffix,step,prefix)=>`<label class="vsl"><span class="vsl-l"><span>${label}</span><b id="o_${id}"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step||1}" value="${val}" data-suffix="${suffix||""}" data-prefix="${prefix||""}" aria-label="${label}"></label>`;
Object.assign(VIZ,{
  playInfl:p=>`<div class="vz-play"><div class="pl-out"><small>After <b id="plY"></b>, ${fmtUnit(p.amount,"$")} buys what</small><div class="vnum" id="plV"></div><small>buys today</small></div><div class="pl-bar"><i id="plBar"></i></div>${vsl("slYears","Years",0,40,p.years,"")}${vsl("slRate","Inflation",0,15,p.rate,"%")}</div>`,
  playGrow:p=>`<div class="vz-play"><div class="pl-two"><div class="vbox"><small>Simple</small><b id="plS"></b></div><div class="vbox gold"><small>Compound</small><b id="plC"></b></div></div><svg class="pl-chart" viewBox="0 0 280 110" preserveAspectRatio="none" aria-hidden="true"><path id="plArea"/><path id="plLs"/><path id="plLc"/></svg>${vsl("slYears","Years",1,40,p.years,"")}${vsl("slRate","Rate",1,15,p.rate,"%")}</div>`,
  playPV:p=>`<div class="vz-play"><div class="pl-two"><div class="vbox green"><small>Worth today</small><b id="plV"></b></div><span class="varrow">←</span><div class="vbox"><small id="plWhen"></small><b>${fmtUnit(p.fv,"$")}</b></div></div><div class="pl-bar"><i id="plBar"></i></div>${vsl("slYears","Wait",1,30,p.years," yrs")}${vsl("slRate","Interest rate",0,15,p.rate,"%")}</div>`,
  playReal:p=>`<div class="vz-play"><div class="sp in" id="plN"><div class="rl"><span>Nominal return</span><b id="plNv"></b></div><div class="rtrack"><i></i></div></div><div class="sp eat in" id="plI"><div class="rl"><span>Inflation</span><b id="plIv"></b></div><div class="rtrack"><i></i></div></div><div style="text-align:center"><span class="vpill green" id="plR"></span></div>${vsl("slRet","Return",0,15,p.ret,"%")}${vsl("slInf","Inflation",0,15,p.inf,"%")}</div>`
});
function plBind(root,upd){
  const all=$$("input[type=range]",root);
  const run=first=>{ all.forEach(i=>{ $("#o_"+i.id,root).textContent=(i.dataset.prefix||"")+fmtN(+i.value)+i.dataset.suffix; i.style.setProperty("--p",(100*(i.value-i.min)/(i.max-i.min))+"%"); }); upd(); if(!first) haptic("select"); };
  all.forEach(i=>{ i.addEventListener("input",()=>run(false)); i.addEventListener("click",e=>e.stopPropagation()); });
  run(true);
}
const yrs=n=>n===1?"1 year":n+" years";
const VIZ_INIT={
  playInfl:(root,p)=>plBind(root,()=>{ const r=+$("#slRate",root).value, y=+$("#slYears",root).value, v=p.amount/Math.pow(1+r/100,y);
    $("#plV",root).textContent=fmtUnit(Math.round(v),"$"); $("#plY",root).textContent=yrs(y); $("#plBar",root).style.width=(100*v/p.amount)+"%"; }),
  playGrow:(root,p)=>plBind(root,()=>{ const r=+$("#slRate",root).value/100, y=+$("#slYears",root).value, P=p.principal;
    const simple=t=>P*(1+r*t), comp=t=>P*Math.pow(1+r,t), top=comp(y), X=t=>(4+272*t/y).toFixed(1), Y=v=>(104-98*(v-P)/Math.max(1,top-P)).toFixed(1);
    let ls="", lc=""; for(let t=0;t<=y;t++){ ls+=(t?"L":"M")+X(t)+" "+Y(simple(t)); lc+=(t?"L":"M")+X(t)+" "+Y(comp(t)); }
    $("#plLs",root).setAttribute("d",ls); $("#plLc",root).setAttribute("d",lc); $("#plArea",root).setAttribute("d",lc+"L"+X(y)+" "+Y(simple(y))+"L"+X(0)+" "+Y(P)+"Z");
    $("#plS",root).textContent=fmtUnit(Math.round(simple(y)),"$"); $("#plC",root).textContent=fmtUnit(Math.round(top),"$"); }),
  playPV:(root,p)=>plBind(root,()=>{ const r=+$("#slRate",root).value, y=+$("#slYears",root).value, v=p.fv/Math.pow(1+r/100,y);
    $("#plV",root).textContent=fmtUnit(Math.round(v),"$"); $("#plWhen",root).textContent="In "+yrs(y); $("#plBar",root).style.width=(100*v/p.fv)+"%"; }),
  playReal:(root)=>plBind(root,()=>{ const n=+$("#slRet",root).value, i=+$("#slInf",root).value, d=n-i, pill=$("#plR",root);
    $("#plN",root).style.setProperty("--w",(100*n/15)+"%"); $("#plI",root).style.setProperty("--w",(100*i/15)+"%"); $("#plNv",root).textContent=n+"%"; $("#plIv",root).textContent=i+"%";
    pill.textContent=`Real return ≈ ${d<0?"−":""}${Math.abs(d)}%`; pill.classList.toggle("coral",d<0); pill.classList.toggle("green",d>=0); })
};

// ---------- 0.3 visuals: used by the lessons outside Module 1 ----------
Object.assign(VIZ,{
  // Generic drag-to-explore: p.sl = sliders, p.out(values) = result boxes, p.bar(values) = optional 0-100 bar
  play:p=>`<div class="vz-play"><div class="pl-two pl-outs" id="plOuts"></div>${p.bar?`<div class="pl-bar"><i id="plBar"></i></div>`:""}${p.sl.map(s=>vsl(s.id,s.l,s.min,s.max,s.val,s.suf,s.step,s.pre)).join("")}</div>`,
  // Line chart: series of points drawn on, with optional dots and labels
  chart:p=>{ const W=300,H=150,px=10,py=14, all=[].concat(...p.series.map(s=>s.pts)), xs=all.map(a=>a[0]), ys=all.map(a=>a[1]).concat(p.zero!=null?[p.zero]:[]);
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=p.ymin!=null?p.ymin:Math.min(...ys), y1=p.ymax!=null?p.ymax:Math.max(...ys);
    const X=x=>px+(W-2*px)*(x-x0)/((x1-x0)||1), Y=y=>H-py-(H-2*py)*(y-y0)/((y1-y0)||1);
    return `<div class="vz-chart">${p.yl?`<small class="cy">${esc(p.yl)}</small>`:""}<div class="cbox"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${p.zero!=null?`<line class="cz" x1="${px}" x2="${W-px}" y1="${Y(p.zero).toFixed(1)}" y2="${Y(p.zero).toFixed(1)}"/>`:""}${(p.vlines||[]).map(v=>`<line class="cv" data-s="${v.s||1}" x1="${X(v.x).toFixed(1)}" x2="${X(v.x).toFixed(1)}" y1="${py-6}" y2="${H-py+6}"/>`).join("")}${p.series.map(s=>`<path class="ln ${s.k||""}" data-s="${s.s||1}" pathLength="1" d="${s.pts.map((q,i)=>(i?"L":"M")+X(q[0]).toFixed(1)+" "+Y(q[1]).toFixed(1)).join("")}"/>`).join("")}${(p.marks||[]).map(m=>`<circle class="cd ${m.k||""}" data-s="${m.s||1}" cx="${X(m.x).toFixed(1)}" cy="${Y(m.y).toFixed(1)}" r="5"/>`).join("")}</svg>${(p.marks||[]).filter(m=>m.l).map(m=>`<span class="cm ${m.k||""} ${m.pos||""}" data-s="${m.s||1}" style="left:${(100*X(m.x)/W).toFixed(1)}%;top:${(100*Y(m.y)/H).toFixed(1)}%">${esc(m.l)}</span>`).join("")}</div>${p.xl?`<div class="cx">${p.xl.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}${p.series.some(s=>s.l)?`<div class="chips2 clg">${p.series.filter(s=>s.l).map(s=>`<span class="lg ${s.k||""}" data-s="${s.s||1}"><i></i>${esc(s.l)}</span>`).join("")}</div>`:""}${p.note?`<span class="vpill ${p.nk||"green"}" data-s="${p.ns||2}">${esc(p.note)}</span>`:""}</div>`; },
  // One bar split into shares, with a legend
  mix:p=>{ const tot=p.segs.reduce((a,s)=>a+s.v,0), d=(s,i)=>(s.s||1)===1?i*.2:0;
    return `<div class="vz-mix">${p.t?`<small class="eyebrow">${esc(p.t)}</small>`:""}<div class="mixbar">${p.segs.map((s,i)=>`<i class="m${i} ${s.k||""}" data-s="${s.s||1}" data-d="${d(s,i)}" style="--w:${(100*s.v/tot).toFixed(2)}%"></i>`).join("")}</div><div class="mixlg">${p.segs.map((s,i)=>`<div class="ml" data-s="${s.s||1}" data-d="${d(s,i)}"><span class="sw m${i} ${s.k||""}"></span><span>${esc(s.l)}</span><b>${esc(s.t!=null?s.t:s.v+"%")}</b></div>`).join("")}</div>${p.note?`<span class="vpill ${p.nk||"green"}" data-s="${p.ns||2}">${esc(p.note)}</span>`:""}</div>`; },
  // Steps joined by arrows, down the screen (default) or across
  flow:p=>`<div class="vz-flow ${p.dir||"col"}">${p.nodes.map((n,i)=>`${i?`<span class="fa" data-s="${n.s||i+1}">${p.dir==="row"?"→":"↓"}</span>`:""}<div class="fn ${n.k||""}" data-s="${n.s||i+1}">${n.e?em(n.e):""}<span class="tx"><b>${esc(n.t)}</b>${n.d?`<small>${esc(n.d)}</small>`:""}</span>${n.v?`<span class="fv">${esc(n.v)}</span>`:""}</div>`).join("")}${p.note?`<span class="vpill ${p.nk||"green"} fnote" data-s="${p.ns||p.nodes.length+1}">${esc(p.note)}</span>`:""}</div>`,
  // Two stacks that balance: what is owned against how it is paid for
  bal:p=>{ const tot=a=>a.reduce((t,x)=>t+x.v,0), mx=Math.max(tot(p.l),tot(p.r)), H=176;
    const col=(arr,t)=>`<div class="bc"><div class="bstack">${arr.map(x=>`<div class="bb ${x.k||""}" data-s="${x.s||1}" style="height:${Math.max(34,Math.round(H*x.v/mx))}px"><b>${esc(x.l)}</b>${x.t?`<small>${esc(x.t)}</small>`:""}</div>`).join("")}</div><span class="lb">${esc(t)}</span></div>`;
    return `<div class="vz-bal-wrap"><div class="vz-bal">${col(p.l,p.lt)}<span class="beq" data-s="${p.es||1}">${p.eq||"="}</span>${col(p.r,p.rt)}</div>${p.note?`<span class="vpill ${p.nk||"green"}" data-s="${p.ns||2}">${esc(p.note)}</span>`:""}</div>`; },
  // A scale with a marker: scores, ratings, how risky something is
  meter:p=>`<div class="vz-meter"><div class="mt-top" data-s="1"><span class="vnum">${esc(p.val)}</span>${p.sub?`<small>${esc(p.sub)}</small>`:""}</div><div class="mt-wrap"><div class="mt-track">${p.segs.map(s=>`<i class="${s.k||""}" style="flex:${s.w||1}"><span>${esc(s.l)}</span></i>`).join("")}</div><b class="mt-pin" data-s="1" style="--at:${p.at}%;--at2:${p.at2!=null?p.at2:p.at}%"></b></div>${p.ends?`<div class="mt-ends"><span>${esc(p.ends[0])}</span><span>${esc(p.ends[1])}</span></div>`:""}${p.note?`<span class="vpill ${p.nk||"green"}" data-s="${p.ns||2}">${esc(p.note)}</span>`:""}</div>`
});
VIZ_INIT.play=(root,p)=>plBind(root,()=>{ const v={}; p.sl.forEach(s=>v[s.id]=+$("#"+s.id,root).value);
  $("#plOuts",root).innerHTML=p.out(v).map(x=>`<div class="vbox ${x.k||""}"><small>${esc(x.l)}</small><b>${esc(x.v)}</b></div>`).join("");
  if(p.bar) $("#plBar",root).style.width=Math.max(0,Math.min(100,p.bar(v)))+"%"; });

const Story={ audio:null, raf:0, timers:[], flat:[], cues:[], total:0, vt:0, vlast:0, src:"", warned:false };
function storyOf(u,l){ return (typeof STORIES!=="undefined" && STORIES[lkey(u,l)]) || null; }
function stCur(){ return Story.flat[L.st.i]; }
function stStep(i){ const f=Story.flat[i==null?L.st.i:i]; return storyOf(L.u,L.l).scenes[f.si].steps[f.pi]; }
function stSetup(){
  const story=storyOf(L.u,L.l); Story.flat=[]; story.scenes.forEach((sc,si)=>sc.steps.forEach((st,pi)=>Story.flat.push({si,pi})));
  const n=(typeof NARR!=="undefined" && NARR.alice) || null; const rec=n&&n[lkey(L.u,L.l)];
  if(rec){ Story.cues=[].concat(...rec.cues); Story.total=rec.d; }
  else { let t=.25; Story.cues=Story.flat.map(f=>{ const w=story.scenes[f.si].steps[f.pi].t.split(/\s+/).length; const c=[t,t+w*.4]; t=c[1]+.5; return c; }); Story.total=t; L.st.silent=true; }
}
function renderStory(){
  const t=TIER[L.tier], story=storyOf(L.u,L.l);
  return `<div class="lesson story" style="--c:${t.c};--cd:${t.cd}">
    <div class="lesson-top"><button class="iconbtn" id="quitBtn" aria-label="${L.st.review?"Back to the quiz":"Quit lesson"}">${L.st.review?I.back:I.x}</button><div class="segs" id="stSegs" aria-label="Lesson parts. Tap one to jump to it">${story.scenes.map((sc,i)=>`<button class="sg" data-sg="${i}" aria-label="Part ${i+1} of ${story.scenes.length}: ${esc(sc.h)}"><i><b></b></i></button>`).join("")}</div><button class="ratebtn" id="stRate" aria-label="Narration speed"></button><button class="iconbtn" id="stMode"></button></div>
    <div class="st-body" id="stBody"><div class="st-head" id="stHead"></div><div class="viz" id="stViz" data-stage="0"></div><div class="st-cap" id="stCap" aria-live="polite"></div></div>
    <div class="checkbar st-bar"><button class="iconbtn" id="stPrev" aria-label="Back one step">${I.stepBack}</button><button class="btn tierbtn" id="stMain"></button><button class="iconbtn" id="stNext" aria-label="Forward one step">${I.stepFwd}</button></div></div>`;
}
function mountStory(){
  stSetup(); Story.scene=-1;
  $("#stPrev",appEl).onclick=e=>{ e.stopPropagation(); haptic("light"); stBack(); };
  $("#stNext",appEl).onclick=e=>{ e.stopPropagation(); haptic("light"); stGo(1); };
  $("#stRate",appEl).onclick=e=>{ e.stopPropagation(); stCycleRate(); };
  $$("[data-sg]",appEl).forEach(b=>b.onclick=e=>{ e.stopPropagation(); haptic("light"); stJump(+b.dataset.sg); });
  if(L.st.review){ $("#quitBtn",appEl).onclick=()=>stFinish(); }
  $("#stMain",appEl).onclick=e=>{ e.stopPropagation(); stMain(); };
  $("#stMode",appEl).onclick=e=>{ e.stopPropagation(); stSetMode(L.st.mode==="watch"?"read":"watch",true); };
  $("#stBody",appEl).onclick=e=>{ if(e.target.closest("button,input,label,.vz-play")) return; stGo(1); };
  stDraw(0,true);
  if(S.lessonMode==="watch") stTellSilent();
  if(S.lessonMode==null) stChoose();
  else if(L.st.mode==="watch" && !L.st.ended) stPlay();
  stLoop();
}
function stChoose(){
  const o=overlay(`<div class="modal"><h3>How do you want this lesson?</h3><p>You can switch any time with the speaker button.</p><div class="modepick">
    <button class="choice" data-m="watch"><span class="ic">${I.sound}</span><span>Watch and listen<span class="sub">Narrated, with the animation playing along</span></span></button>
    <button class="choice" data-m="read"><span class="ic">${I.book}</span><span>Read quietly<span class="sub">No sound. Tap through at your own pace</span></span></button></div></div>`,{centered:true,onClose:false});
  $$("[data-m]",o).forEach(b=>b.onclick=()=>{ closeOverlay(); stSetMode(b.dataset.m,false); });
}
// Lessons whose narration has not been recorded yet play on a timer, without sound. Say so once.
function stTellSilent(){ if(L&&L.st&&L.st.silent&&!Story.warned){ Story.warned=true; setTimeout(()=>toast("This lesson has no narration yet. It plays without sound for now"),600); } }
function stSetMode(m,announce){
  S.lessonMode=m; save(); L.st.mode=m;
  if(m==="watch") stTellSilent();
  if(m==="watch"){ L.st.ended=false; stPlay(); if(announce) toast("Sound on"); }
  else { stPause(); if(announce) toast("Reading mode. Tap to continue"); }
  stUI();
}
function stAudio(){
  if(!Story.audio){ const a=new Audio(); a.preload="auto";
    a.addEventListener("ended",()=>{ if(L&&L.st&&view.name==="lesson"&&L.phase==="story"){ L.st.playing=false; L.st.ended=true; stUI(); } });
    a.addEventListener("error",()=>stSilent());
    ["loadedmetadata","play","playing"].forEach(ev=>a.addEventListener(ev,stApplyRate));   // WebKit resets the rate when a new file loads
    Story.audio=a; stApplyRate(); }
  return Story.audio;
}
function stSilent(){
  if(!L||!L.st||L.st.silent) return; L.st.silent=true; Story.vt=Story.cues[L.st.i][0]; Story.vlast=performance.now();
  if(!Story.warned){ Story.warned=true; toast("Narration is not available here. Playing without sound"); }
}
function stPlay(){
  const st=L.st; if(st.held){ stGo(1); return; }
  st.playing=true; st.ended=false; st.userPaused=false; Story.vlast=performance.now();
  if(!st.silent){
    const a=stAudio(), src=AUDIO_BASE+"alice-"+lkey(L.u,L.l)+".m4a";
    if(Story.src!==src){ Story.src=src; a.src=src; }
    stApplyRate();
    const at=Story.cues[st.i][0]; try{ if(Math.abs(a.currentTime-at)>.3 || a.ended) a.currentTime=at; }catch(e){}
    const pr=a.play(); if(pr&&pr.catch) pr.catch(err=>{ if(!L||!L.st) return; if(err&&err.name==="NotAllowedError"){ L.st.playing=false; stUI(); } else if(err&&err.name!=="AbortError") stSilent(); });
  } else Story.vt=Story.cues[st.i][0];
  stUI();
}
function stPause(){ if(L&&L.st) L.st.playing=false; if(Story.audio){ try{ Story.audio.pause(); }catch(e){} } if(L&&L.st&&view.name==="lesson"&&L.phase==="story") stUI(); }
function stStop(){ cancelAnimationFrame(Story.raf); Story.timers.forEach(clearTimeout); Story.timers=[]; if(Story.audio){ try{ Story.audio.pause(); }catch(e){} } }
function stNow(){ if(L.st.silent) return Story.vt; return Story.audio?Story.audio.currentTime:0; }
function stLoop(){
  cancelAnimationFrame(Story.raf);
  const tick=()=>{
    if(!L||L.phase!=="story"||view.name!=="lesson") return;
    const st=L.st;
    if(st.mode==="watch"&&st.playing){
      const now=performance.now(); if(st.silent){ Story.vt+=Math.min(.25,(now-Story.vlast)/1000)*(S.rate||1); } Story.vlast=now;
      const t=stNow();
      if(stStep().hold && t>=Story.cues[st.i][1]){ st.held=true; st.playing=false; if(!st.silent&&Story.audio){ try{ Story.audio.pause(); }catch(e){} } stUI(); }
      else { let k=st.i; while(k+1<Story.flat.length && !stStep(k).hold && t>=Story.cues[k+1][0]-.03) k++;
        if(k!==st.i){ st.i=k; stDraw(1,false); } }
      if(st.silent && t>=Story.total){ st.playing=false; st.ended=true; stUI(); }
    }
    Story.raf=requestAnimationFrame(tick);
  };
  Story.raf=requestAnimationFrame(tick);
}
// Narration speed: one button in the lesson cycles through these, and Profile has the same choice.
const RATES=[1,0.85,0.75,1.25];
function stApplyRate(){ const a=Story.audio, r=S.rate||1; if(!a) return; try{ a.defaultPlaybackRate=r; if(a.playbackRate!==r) a.playbackRate=r; a.preservesPitch=true; a.webkitPreservesPitch=true; }catch(e){} }
function stCycleRate(){ const i=RATES.indexOf(S.rate||1); S.rate=RATES[(i+1)%RATES.length]; save(); stApplyRate(); stUI(); haptic("light"); toast(S.rate===1?"Normal speed":S.rate<1?"Slower: "+S.rate+"×":"Faster: "+S.rate+"×"); }
// Move to step k: redraw, and in Watch mode carry the narration to the start of that step.
function stTo(k){
  const st=L.st, d=k>=st.i?1:-1;
  st.i=k; st.ended=false; st.held=false; stDraw(d,d<0);
  // If the learner pressed Pause themselves, stepping keeps it paused; otherwise the narration carries on from the new step.
  if(st.mode==="watch"){ const at=Story.cues[st.i][0]; if(st.silent) Story.vt=at; else if(Story.audio){ try{ Story.audio.currentTime=at; }catch(e){} } if(!st.playing && !st.userPaused) stPlay(); else stUI(); }
}
function stGo(d){
  const st=L.st, last=Story.flat.length-1;
  if(d>0 && st.i>=last){ stFinish(); return; }
  if(d<0 && st.i<=0) return;
  stTo(st.i+d);
}
// Back works like a music player: well into a narrated step it replays that step, otherwise it goes to the one before.
function stBack(){
  const st=L.st;
  if(st.mode==="watch" && st.playing && !st.held && stNow()-Story.cues[st.i][0]>2.5){ const at=Story.cues[st.i][0]; if(st.silent) Story.vt=at; else if(Story.audio){ try{ Story.audio.currentTime=at; }catch(e){} } return; }
  if(st.i<=0){ if(st.mode==="watch"){ stTo(0); } return; }
  stGo(-1);
}
function stJump(si){ const k=Story.flat.findIndex(f=>f.si===si); if(k>=0) stTo(k); }
// From the quiz, reopen the lesson to check something, then come back to the same question.
function stReview(){ if(!L||L.phase!=="q") return; L.phase="story"; L.st={i:0,mode:S.lessonMode||"watch",playing:false,ended:false,silent:false,review:true}; navHint="pop"; render(); toast("Tap the arrow to return to your question"); }
function stMain(){
  const st=L.st, last=Story.flat.length-1;
  if(st.mode==="read"){ stGo(1); return; }
  if(st.ended){ stFinish(); return; }
  if(st.held){ stGo(1); return; }
  if(st.playing){ stPause(); st.userPaused=true; stUI(); } else stPlay();
}
function stFinish(){ stStop(); L.phase="q"; navHint="push"; render(); }
function stUI(){
  const st=L.st, main=$("#stMain",appEl), mode=$("#stMode",appEl), prev=$("#stPrev",appEl); if(!main) return;
  const last=st.i>=Story.flat.length-1;
  const quiz=st.review?"Back to the quiz":"Start the quiz";
  if(st.mode==="read") main.innerHTML=last?quiz:"Continue";
  else main.innerHTML = st.ended ? quiz : st.held ? "Continue" : st.playing ? `${I.pause}<span>Pause</span>` : `${I.play}<span>Play</span>`;
  mode.innerHTML = st.mode==="watch" ? I.sound : I.mute;
  mode.setAttribute("aria-label", st.mode==="watch" ? "Sound is on. Switch to reading" : "Sound is off. Switch to watch and listen");
  prev.disabled = st.i<=0 && !(st.mode==="watch"&&st.playing);
  const rate=$("#stRate",appEl); if(rate){ const r=S.rate||1; rate.hidden = st.mode!=="watch"; rate.textContent=r+"×"; rate.classList.toggle("set",r!==1); rate.setAttribute("aria-label","Narration speed "+r+" times. Tap to change"); }
  const cur=Story.flat[st.i].si; $$("#stSegs .sg",appEl).forEach((b,i)=>b.classList.toggle("cur",i===cur));
}
function stStageOf(){ const f=stCur(), step=storyOf(L.u,L.l).scenes[f.si].steps[f.pi]; return step.v!=null?step.v:f.pi+1; }
function stDraw(dir,instant){
  const st=L.st, story=storyOf(L.u,L.l), f=stCur(), sc=story.scenes[f.si], step=sc.steps[f.pi];
  const viz=$("#stViz",appEl), body=$("#stBody",appEl); if(!viz) return;
  const stage = step.v!=null ? step.v : f.pi+1;
  if(Story.scene!==f.si){
    const first=Story.scene===-1; Story.scene=f.si;
    Story.timers.forEach(clearTimeout); Story.timers=[];
    $("#stHead",appEl).innerHTML=`<div class="eyebrow">${esc(courseOfUnit(L.u).short)} · Lesson ${L.l} · ${f.si+1} of ${story.scenes.length}</div><h2>${esc(sc.h)}</h2>`;
    viz.className="viz"; viz.dataset.stage="0"; viz.innerHTML=(VIZ[sc.viz]||(()=>""))(sc.p||{});
    if(VIZ_INIT[sc.viz]) VIZ_INIT[sc.viz](viz,sc.p||{});
    stStage(0,true);
    if(!first && !REDUCE){ body.classList.remove("st-anim-fwd","st-anim-back"); void body.offsetWidth; body.classList.add(dir<0?"st-anim-back":"st-anim-fwd"); }
    if(instant||REDUCE) stStage(stage,true); else Story.timers.push(setTimeout(()=>{ if(L&&L.st&&L.phase==="story"&&Story.scene===stCur().si) stStage(stStageOf(),false); }, first?260:180));
  } else stStage(stage,instant);
  const cap=$("#stCap",appEl); cap.innerHTML=`<p class="capin">${termify(step.t,L.tier)}</p>`;
  $$("[data-term]",cap).forEach(b=>b.addEventListener("click",e=>{ e.stopPropagation(); if(L.st.mode==="watch") stPause(); openTerm(b.dataset.term); }));
  $$("#stSegs i b",appEl).forEach((b,i)=>{ b.style.width = i<f.si ? "100%" : i===f.si ? Math.round(100*(f.pi+1)/sc.steps.length)+"%" : "0%"; });
  stUI();
}
function countTo(el,from,to,unit,dur){
  if(REDUCE||from===to){ el.textContent=fmtUnit(to,unit); return; }
  const t0=performance.now(); el._tok=(el._tok||0)+1; const tok=el._tok;
  const step=now=>{ if(el._tok!==tok||!el.isConnected) return; const p=Math.min(1,(now-t0)/dur); const raw=from+(to-from)*(1-Math.pow(1-p,3)); el.textContent=fmtUnit(Number.isInteger(from)&&Number.isInteger(to)?Math.round(raw):Math.round(raw*10)/10,unit); if(p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function stStage(n,instant){
  const viz=$("#stViz",appEl); if(!viz) return;
  const prev=+viz.dataset.stage||0; viz.dataset.stage=n;
  const watching=!!(L&&L.st&&L.st.mode==="watch"&&L.st.playing);
  viz.classList.toggle("s2",n>=2); viz.classList.toggle("s3",n>=3);
  // Delayed reveals are guarded, not cancelled: a quick tap forward must not swallow a reveal that was still waiting.
  const later=(el,s,fn,ms)=>{ if(instant||ms<=0) fn(); else Story.timers.push(setTimeout(()=>{ if(el.isConnected && +viz.dataset.stage>=s) fn(); },ms)); };
  $$("[data-s]",viz).forEach(el=>{ const s=+el.dataset.s;
    if(s<=n){ if(!el.classList.contains("in")) later(el,s,()=>el.classList.add("in"), Math.max(0,s-prev-1)*450+(watching&&el.dataset.dw!=null?+el.dataset.dw/(S.rate||1):(+el.dataset.d||0))*1000); }
    else el.classList.remove("in"); });
  $$("[data-count]",viz).forEach(el=>{ const [a,b]=el.dataset.count.split(",").map(Number), cs=+el.dataset.cs, unit=el.dataset.unit, dur=+el.dataset.dur||1000;
    if(cs<=n){ if(!el._on){ el._on=true; if(instant) el.textContent=fmtUnit(b,unit); else later(el,cs,()=>{ if(el._on) countTo(el,a,b,unit,dur); }, Math.max(0,cs-prev-1)*450+60); } }
    else if(el._on){ el._on=false; el._tok=(el._tok||0)+1; el.textContent=fmtUnit(a,unit); } });
  $$(".vbar",viz).forEach(bar=>{ const segs=JSON.parse(bar.dataset.segs), tot=segs.filter(s=>s[1]<=n).reduce((a,s)=>a+s[0],0), lab=$(".tot",bar), was=bar._tot||0; bar._tot=tot;
    if(!tot){ lab.textContent=""; return; } if(instant||!was) lab.textContent=fmtUnit(tot,bar.dataset.unit); else if(was!==tot) countTo(lab,was,tot,bar.dataset.unit,800); });
}
document.addEventListener("visibilitychange",()=>{ if(document.hidden && L && L.st && L.phase==="story" && L.st.playing) stPause(); });

// ---------- Phone scaling & keyboard ----------
function fitPhone(){
  if(matchMedia("(max-width:520px),(max-height:560px)").matches){ phoneEl.style.transform=""; return; }
  const s=Math.min(1,(innerHeight-32)/844,(innerWidth-32)/390); phoneEl.style.transform=`scale(${s})`;
}
addEventListener("resize",fitPhone); fitPhone();
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ if($("#ovl",appEl)) { const o=$("#ovl",appEl); if(!o.dataset.locked) closeOverlay(); } else if(openNode){ openNode=null; render(); } } });
setInterval(()=>{ const n=S.hearts; syncHearts(); if(S.hearts!==n && (view.name==="main"||view.name==="stat")) render(); },30000);

render();
initShop();


