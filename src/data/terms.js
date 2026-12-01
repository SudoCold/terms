import investing from './investing.js';
import management from './management.js';
import sales from './sales.js';
import marketing from './marketing.js';
import board from './board.js';
import ventureCapital from './venture-capital.js';

// Original, plain-language explanations. Categories indicate the primary area of study.
const finance = `
Accounts Payable|AP|Money a business still needs to pay for things it already received, like a shop's unpaid bill for snacks.
Accounts Receivable|AR|Money customers still owe a business for things they already received, like a cake they agreed to pay for later.
Accrual Accounting||Writing down money earned and costs owed when the work happens, even if the money is paid later.
Amortization||Spreading the cost of something without a physical shape, like a patent, over its useful years, or paying a loan in scheduled parts.
Annual Percentage Rate|APR|The yearly cost of borrowing shown as a percentage, including interest and certain fees under the rules used.
Asset||Something useful that a person or business controls and expects to benefit from, like money, a delivery bike, or a building.
Asset Allocation||How you divide investment money among different kinds of things, like shares, loans to companies, and cash.
Balance Sheet||A money snapshot showing what a business owns, what it owes, and what is left for its owners on one date.
Bear Market||A long stretch when market prices fall, often described for stocks as a drop of at least 20% from a recent high.
Beta||A number showing how much an investment has tended to move when a chosen market moves, based on past results.
Bond||A way to lend money to a government or company, which promises payments under agreed rules, usually including interest.
Book Value||What something is worth in the accounting records, which may differ from its selling price; for a company, usually assets minus debts and other obligations.
Bull Market||A long stretch when market prices generally rise and many people feel hopeful about investing.
Capital Expenditure|CapEx|Money spent on something a business will use for a long time, like a delivery truck or a new building.
Capital Gain||The amount an asset's value rises above what you paid for it, with the gain usually called realized when you sell.
Cash Flow||Money moving into and out of a business, like customer payments coming in and rent payments going out.
Compound Interest||Interest added to both your starting money and earlier interest, like a snowball growing as it rolls.
Cost of Capital||The return lenders and owners expect for letting a business use their money, considering the risk they take.
Cost of Goods Sold|COGS|What the products a business sold cost to buy or make, like the ingredients and baking work for cakes sold.
Current Ratio||A business's short-term assets divided by its short-term bills, giving a rough idea of whether it can cover them.
Debt-to-Equity Ratio|D/E|A comparison of a company's debt with the owners' stake, showing how much it relies on borrowing versus owners' money.
Depreciation||Spreading the cost of a lasting physical item, like a van, over the years a business expects to use it.
Discount Rate||The rate used to work out what future money is worth today, allowing for waiting and risk.
Discounted Cash Flow|DCF|Estimating an investment's value today by adding up its expected future cash after adjusting for waiting and risk.
Diversification||Spreading investments across different things so one problem has less effect, like not carrying all your eggs in one basket; losses are still possible.
Dividend||Money or extra shares a company gives its shareholders, rather like sharing part of a shop's earnings with its owners.
Dividend Yield||A stock's yearly dividend per share divided by its current price, shown as a percentage.
Earnings per Share|EPS|A company's profit available for ordinary shareholders divided by its average number of ordinary shares during the period.
EBIT||A business's profit before subtracting interest on borrowing and income taxes, helping show how its work is doing.
EBITDA||Profit measured before subtracting interest, income taxes, and the accounting costs of using long-lasting assets; it is different from cash coming in.
Enterprise Value|EV|A common estimate of a whole business's value: the market value of its shares plus debt and other claims, minus cash.
Equity||The owners' share of a business after subtracting everything it owes from everything it owns.
Exchange-Traded Fund|ETF|A basket of investments you can buy a share of on an exchange, much like buying a single company's share.
Free Cash Flow|FCF|Usually, cash from running a business minus spending on lasting equipment and similar assets, showing what cash remains after those purchases.
Gross Profit||Sales money minus the cost of the products sold, before subtracting other bills such as office rent and income taxes.
Hedging||Using a second deal to help soften a financial risk, like arranging a fixed fuel price to reduce the risk of rising fuel costs.
Income Statement||A report showing a business's earnings, costs, and final profit or loss for a stretch of time.
Inflation||When prices generally rise over time, so the same amount of money buys less than before.
Initial Public Offering|IPO|The first time a company offers its shares for sale to the public through a public share offering.
Interest Coverage Ratio||Profit before interest and income taxes divided by interest costs, showing how many times that profit covers the interest bill.
Internal Rate of Return|IRR|An estimated yearly investment rate that makes future money coming in and going out balance in today's terms; some payment patterns give more than one answer.
Leverage||Using borrowed money or similar tools to make investment results bigger, which can increase both gains and losses.
Liability||Something a person or business owes or is required to provide, like an unpaid bill or a loan.
Liquidity||How easily something can become cash without losing much value, or how readily a business can pay bills due soon.
Market Capitalization||The stock market's total price for a company's shares, found by multiplying one share's price by the number of shares outstanding.
Mutual Fund||A shared pot of investors' money used to buy investments, whose shares are usually bought or sold at a calculated end-of-day value.
Net Asset Value|NAV|What a fund owns minus what it owes, often divided by its number of shares to find the value of one share.
Net Income||The profit left after a business subtracts all its expenses, including interest and income taxes, for a period.
Net Present Value|NPV|What an investment's expected money coming in is worth today minus what its money going out is worth today.
Operating Cash Flow|OCF|Cash coming in from a business's everyday work minus cash going out for that work during a period.
Operating Expense|OpEx|A cost of keeping a business running, like office rent, office pay, or advertising, rather than buying a lasting asset.
Portfolio||All the investments a person or group holds, like a collection containing shares, bonds, and funds.
Present Value|PV|What money promised for the future is worth today after allowing for waiting and a chosen rate.
Price-to-Book Ratio|P/B|A company's share market value divided by the owners' value in its accounting records, comparing the market price with the book value.
Price-to-Earnings Ratio|P/E|A share's price divided by its earnings per share, showing the price paid for each unit of yearly profit; zero or negative earnings make it unhelpful.
Principal||The starting amount of a loan or investment, before adding interest or other gains and losses.
Quick Ratio||A comparison of cash and other assets that can become cash quickly with bills due soon, usually leaving out stock and prepaid costs.
Return on Assets|ROA|A measure of how much profit a business makes compared with the assets it uses, often net income divided by average assets.
Return on Equity|ROE|A measure of profit compared with the owners' stake in a business, often net income divided by average equity.
Return on Investment|ROI|How much you gained after costs compared with what you spent, usually as a percentage, like earning 10 on an investment of 100.
Risk Premium||The extra return investors expect for taking more risk than a chosen lower-risk comparison.
Time Value of Money||Money today can be worth more than the same amount later because you can use it or earn a return while you wait.
Weighted Average Cost of Capital|WACC|The average return a business's lenders and owners require, weighted by how much funding each provides and allowing for tax effects on debt.
Working Capital||Short-term assets minus short-term bills, giving a rough picture of the resources available to keep everyday work going.
Yield to Maturity|YTM|A bond's estimated yearly return if bought at today's price, held until repayment, paid as promised, and its interest reinvested at that same rate.
Annual Percentage Yield|APY|The percentage your savings would grow in one year, including interest earned on earlier interest, if the money stays saved at that rate.
Arbitrage||Trying to earn money by buying something in one market and selling it for more in another, after paying trading costs.
Basis Point|bp|A tiny unit for measuring percentage changes: 100 basis points equal one percentage point, so a rise from 4% to 5% is 100 basis points.
Capital Budgeting||Deciding which big, long-lasting purchases a business should make by comparing their likely costs, benefits, and risks.
Capital Structure||The mix of borrowed money and owners' money used to pay for a business and its activities.
Cash Conversion Cycle|CCC|About how many days a business's cash is tied up between paying for stock and collecting money from customers, allowing for supplier payment time.
Collateral||Something a borrower promises as backup for a loan, like a car the lender may take if the loan is not repaid.
Coupon Rate||A bond's promised yearly interest as a percentage of its original face amount, which can differ from what you earn at today's price.
Credit Risk||The chance of losing money because someone does not repay a loan or make another promised payment.
Current Yield||A bond's yearly interest payment divided by its price today, leaving out gains or losses when it is sold or repaid.
Debt Service Coverage Ratio|DSCR|Money available for loan payments divided by the principal and interest due, using the lender's agreed way of counting available money.
Deferred Revenue||Money a business received before doing the promised work, like payment for a cake it has not baked yet.
Dilution||When new shares are added and an existing owner's percentage becomes smaller, like cutting a pizza into more slices for more people.
Duration||A bond measure related to when payments arrive; one common version estimates how much its price could change when interest rates move a little.
Effective Interest Rate|EIR|A rate that counts interest building on earlier interest and, in some uses, certain fees, giving a fuller picture than the stated rate alone.
Expense Ratio||The share of a fund's average value used each year to pay its running costs, shown as a percentage; other costs may also apply.
Financial Modeling||Making a number-based picture of a business to explore what might happen if sales, costs, or other guesses change.
Forward Contract||A private agreement to buy or sell something later at a price agreed today, with the risk that the other side may not follow through.
Futures Contract||An agreement traded on an exchange to buy, sell, or settle the value of something later under set rules, which may require extra cash along the way.
Goodwill||An accounting amount from buying a business that reflects value beyond separately identified assets minus obligations, such as benefits from its reputation or team.
Impairment||Reducing an asset's value in the books when the accounting rules show that the recorded amount is too high.
Index Fund||A basket of investments designed to follow a chosen market list, with results that can differ because of fees and other costs.
Inventory Turnover||How often a business sells and replaces its stock, usually found by dividing the cost of goods sold by average stock value.
Leveraged Buyout|LBO|Buying a business mostly with borrowed money, often relying on that business's future cash and assets to support the loan.
Net Debt||Usually, a company's interest-paying debt minus its cash and money that can quickly become cash.
Option||A bought right to buy or sell something at a set price under agreed rules, without having to use that right.
Payback Period||How long an investment takes to bring back the money first spent on it; the basic version ignores later earnings and the value of waiting.
Preferred Stock||A type of company share that usually gets paid before ordinary shares for dividends and money left after closing, depending on its rules.
Profitability Index|PI|The value today of expected investment cash coming in divided by the value today of cash going out; above one means benefits exceed costs at that rate.
Retained Earnings||The total profit a business has kept instead of paying it all to owners, recorded in its books rather than held in a separate cash jar.
Return on Invested Capital|ROIC|A business's operating profit after tax compared with the money invested in its operations, using a clearly chosen calculation.
Risk-Free Rate||A comparison rate meant to have very little risk of missed payment for a given currency and time, though inflation can still reduce buying power.
Solvency||A business's ability to meet its debts and other financial promises over the long run.
Terminal Value||An estimate of what an investment will be worth after the years covered by a detailed forecast, which depends heavily on the guesses used.
Yield Curve||A chart comparing interest returns on similar loans that are due to be repaid at different times.
`;

const business = `
Acquisition||When one company buys control of another business, or buys some of its assets, like a bakery buying another shop.
Bootstrapping||Starting and growing a business mainly with your own money and customer payments instead of lots of outside funding.
Brand Equity||The extra value a name or brand brings because people know it, trust it, or feel good about it.
Break-Even Point||The point where sales cover all costs, so the business has made neither a profit nor a loss.
Business Model||The plan for how a business helps customers, delivers its product or service, and makes enough money to keep going.
Business-to-Business|B2B|When a business sells to other businesses, like a flour supplier selling bags of flour to bakeries.
Business-to-Consumer|B2C|When a business sells directly to people for their own use, like a bakery selling you a birthday cake.
Burn Rate||How quickly a business spends its cash, often measured each month as total spending or spending minus cash coming in.
Churn Rate||The percentage of customers or repeating sales lost over a chosen time, compared with a clearly defined starting group.
Competitive Advantage||Something that helps a business serve customers better or succeed more than its rivals, like a special recipe or faster delivery.
Contribution Margin||Sales money left after costs that change with sales, which helps pay fixed bills and then creates profit.
Conversion Rate||The percentage of a group that takes a wanted step, like how many shop visitors buy something.
Core Competency||Something a business does especially well that helps it create value, like designing simple products or delivering orders reliably.
Customer Acquisition Cost|CAC|The cost of gaining a new customer, usually found by dividing sales and marketing costs by new customers gained.
Customer Lifetime Value|CLV|An estimate of how much a customer will contribute over the whole relationship, using a stated way of counting sales or profit.
Customer Relationship Management|CRM|Keeping track of customer details and conversations so a business can serve people and manage sales better, often using software.
Distribution Channel||The route a product takes to reach its customer, like going from a maker to a shop to you.
Due Diligence||Carefully checking facts before an important deal, like examining a shop's bills and sales before buying it.
E-Commerce||Buying and selling products or services over the internet, like ordering shoes from an online shop.
Economies of Scale||When making or selling more lowers the average cost of each item, like buying ingredients in bigger, cheaper batches.
Entrepreneurship||Starting and building a business by spotting an opportunity, organizing resources, and taking on uncertainty.
Fixed Cost||A cost that stays about the same within a normal activity range, like a shop's monthly rent even when sales change.
Franchise||An arrangement where someone pays to run a business using another company's brand and methods under agreed rules.
Go-to-Market Strategy|GTM|A plan for bringing a product to customers, including who will buy it, its price, and how it will be sold.
Gross Margin||The percentage of sales left after paying for the products sold, before other business costs are subtracted.
Inventory||The goods and materials a business keeps to sell or use in making things, like shoes on shelves and fabric in storage.
Joint Venture|JV|When two or more businesses agree to work on a shared business activity and share its risks and rewards.
Key Performance Indicator|KPI|An important measurement that shows progress toward a goal, like deliveries arriving on time or customers renewing.
Lead Generation||Finding people or businesses who might be interested in buying, like collecting contact details from visitors who ask about a product.
Market Research||Gathering information about customers and competitors to help a business understand what people want and how to serve them.
Market Segmentation||Splitting a broad market into groups with similar needs or traits, like grouping bicycle buyers into commuters and racing fans.
Market Share||The portion of a market's total sales that belongs to one business, measured consistently by money or number of items.
Merger||When businesses join together into one combined business, under an agreement about ownership and how it will operate.
Minimum Viable Product|MVP|A simple early version with enough features to test a key idea and learn from real users.
Net Profit Margin||The percentage of sales left as profit after all expenses, including interest and taxes, are subtracted.
Outsourcing||Paying an outside person or company to do work for a business, like hiring another company to handle deliveries.
Overhead||The shared costs of running a business that are not easily tied to one specific product or job, like office rent.
Pivot||Making a major change to a business idea or approach after learning something, like switching from selling lunch boxes to providing school lunches.
Pricing Strategy||The approach a business uses to decide prices, considering costs, customers, competitors, and the results it wants.
Product-Market Fit|PMF|When a product meets a real need well enough that a clear group of customers wants and keeps using it.
Profit||The money left when a business subtracts its costs from what it earned during a period.
Recurring Revenue||Money a business expects to receive repeatedly from continuing customer arrangements, like monthly subscriptions.
Revenue||Money a business earns from selling goods or services before subtracting its costs, which may arrive before or after payment.
Runway||About how long a business's cash will last if it keeps using up cash at its current pace.
Sales Funnel||A picture of the steps from many people first hearing about a product to a smaller group becoming customers.
Scalability||How well a business can handle more customers or work without its costs and problems growing just as quickly.
Stakeholder||Anyone affected by or able to affect a business, such as customers, workers, owners, suppliers, and neighbors.
Supply Chain||The linked people and businesses that help make and deliver a product, from raw materials to the final customer.
Target Market||The group of customers a business chooses to serve, such as families looking for affordable school shoes.
Unique Selling Proposition|USP|A clear reason customers might choose one product over others, like shoes repaired for free for a year.
Unit Economics||The money earned and spent for one business unit, such as one order or one customer, to see whether it makes financial sense.
Value Proposition||A clear explanation of how a product helps its customer and why that benefit matters.
Variable Cost||A cost that changes with how much a business makes or sells, like using more flour when baking more bread.
Venture Capital|VC|Money invested in young businesses with high growth hopes in exchange for ownership, accepting a large risk of losing the investment.
Vertical Integration||When a business takes over another step in making or delivering its product, like a bakery buying its flour mill.
Annual Recurring Revenue|ARR|The value of repeating customer payments worked out for one year, usually leaving out one-time sales.
Average Order Value|AOV|The average amount customers spend each time they order, found by dividing sales money by the number of orders.
Backlog||Customer orders or work a business has accepted but has not finished yet, like cakes waiting to be baked.
Brand Positioning||The place a business wants its brand to hold in customers' minds, like being the affordable choice or the fancy choice.
Business Continuity Planning|BCP|Preparing ways to keep important work going during trouble, like a shop planning what to do during a power cut.
Channel Conflict||When different sellers or sales routes for the same business compete in ways that cause problems, like its website undercutting its shops.
Cohort Analysis||Comparing groups that share a starting event, like checking whether customers who joined in January stay longer than those who joined in February.
Cross-Selling||Offering a related extra product to a customer, like suggesting a helmet to someone buying a bicycle.
Customer Retention Rate||The percentage of starting customers who are still customers after a chosen time, without counting newly added customers.
Customer Success||Helping customers get the results they wanted from a product so they keep finding it useful.
Demand Forecasting||Estimating how much customers will want in the future, like guessing how many umbrellas a shop may sell next month.
Direct-to-Consumer|D2C|When a brand sells straight to the people using its products instead of selling through another retailer.
Employee Turnover||How often workers leave a business and need replacing, usually measured over a chosen period.
Enterprise Resource Planning|ERP|A shared software system that connects business tasks such as buying supplies, tracking stock, recording money, and paying workers.
Freemium||Offering a basic product for free while charging for extra features, like a free game with a paid upgrade.
Fulfillment||Getting an order ready and delivered to the customer, including picking items, packing them, and sending them out.
Gross Merchandise Value|GMV|The total value of goods sold through a marketplace under its counting rules, which is different from the marketplace's own earnings.
Ideal Customer Profile|ICP|A description of the kind of customer or company most likely to need a product and benefit from buying it.
Inbound Marketing||Attracting customers with useful things they choose to find, like helpful videos, articles, or answers to their questions.
Licensing||Giving someone permission to use something you own, such as a design or song, under agreed rules and often for a fee.
Logistics||Planning and managing how goods move and are stored, so the right items reach the right places on time.
Market Penetration||How much a product is used in its target market, or a growth approach focused on selling existing products to that market.
Markup||The amount added to an item's cost to set its selling price, often shown as a percentage of cost.
Monthly Recurring Revenue|MRR|The value of repeating customer payments worked out for one month, usually leaving out one-time purchases.
Net Promoter Score|NPS|A survey score based on how likely customers say they are to recommend a business, calculated as promoters' percentage minus detractors' percentage.
Net Revenue Retention|NRR|How much repeating sales money remains from the same starting customers after upgrades, downgrades, and losses, without adding new customers.
Omnichannel||Connecting a business's sales and service routes so customers can move smoothly between them, like ordering online and returning in a shop.
Order-to-Cash|O2C|All the steps from receiving a customer order to collecting the payment, including delivery and sending the bill.
Penetration Pricing||Starting with a low price to attract customers and gain a place in the market, with the risk that later increases upset buyers.
Price Skimming||Starting a product at a high price for willing early buyers, then lowering the price to reach more customers.
Procurement||The work of finding suppliers, agreeing prices and terms, and buying the goods or services a business needs.
Product Lifecycle||The stages a product may pass through, from launch and growth to slower sales and decline, though not every product follows the same path.
Product Roadmap||A broad plan showing where a product is heading and which improvements matter most, rather than a promise of every exact release date.
Purchase Order|PO|A buyer's document telling a seller what it wants to buy, how much, and under which price and delivery terms.
Revenue Operations|RevOps|Coordinating sales, marketing, and customer service using shared information and processes so they work toward the same growth goals.
Sales Pipeline||The possible deals a sales team is working on, organized by how far each has moved toward a purchase.
Service Level Agreement|SLA|An agreement describing the service a customer should receive, like response times, how performance is measured, and what happens if targets are missed.
Share of Wallet||The portion of a customer's spending in one category that goes to a particular business, like one cafe's share of their coffee spending.
Social Enterprise||A business that works toward a social or environmental goal while earning money to support its work.
Strategic Partnership||When businesses work together over time to help important shared goals, like a bike maker teaming up with a delivery service.
Switching Cost||The money, time, or effort needed to change to another provider, like moving your photos and learning a new app.
Total Cost of Ownership|TCO|The full cost of buying, using, maintaining, and eventually replacing or disposing of something, rather than just its price tag.
Upselling||Offering a customer a bigger or upgraded version of what they are considering, like a larger drink for an extra charge.
Value-Based Pricing||Setting a price mainly around how much benefit customers believe they receive, rather than only what the product costs to make.
Win Rate||The share of considered sales opportunities that become won deals, using a clearly defined group and time period.
`;

const mba = `
Agency Theory||The study of what happens when someone acts for someone else, especially when they want different things or know different facts.
Balanced Scorecard||A way to track a business using several views together: money, customers, internal work, and learning, rather than only counting profit.
BATNA||Your best other choice if a deal does not happen, like buying from another shop if you cannot agree on a price.
Benchmarking||Comparing your results or methods with useful examples or standards to see where you could improve.
Blue Ocean Strategy||Finding a new way to serve customers that offers different value and costs, instead of fighting rivals over the same choices.
Bottleneck||The slowest or most limited step holding back the whole process, like one small oven limiting a bakery's output.
Capital Asset Pricing Model|CAPM|A model estimating the return investors expect using a low-risk comparison rate, an investment's market sensitivity, and the market's extra expected return.
Change Management||Helping people move to a new way of working, including explaining the change, preparing them, and supporting them as they learn.
Competitive Strategy||A business's choices about which customers to serve and how to win their business against other sellers.
Confirmation Bias||Paying extra attention to facts that support what you already believe while overlooking facts that challenge it.
Corporate Governance||The rules, roles, and checks that guide a company and help make its leaders answer for their decisions.
Cost Leadership||Trying to make and deliver a suitable product at a lower cost than rivals, so the business has a cost advantage.
Decision Tree||A branching picture of choices and possible outcomes, like a map showing what might happen after each decision.
Design Thinking||Solving problems by understanding users, trying ideas, building simple versions, and learning from how people use them.
Differentiation||Making a product meaningfully different in ways customers value, like offering easier repairs or a more comfortable design.
Disruptive Innovation||When a simpler or different offering starts with overlooked or new customers, improves, and eventually challenges established businesses.
Elasticity of Demand||How strongly the amount people want to buy changes when the price changes, comparing percentage changes in each.
Emotional Intelligence|EQ|Understanding and managing your feelings and noticing others' feelings, so you can respond thoughtfully and work well with people.
Expected Value||The average outcome you would expect over many repeats, found by giving each possible outcome weight based on its chance.
First-Mover Advantage||A possible benefit from entering a market early, like building customer trust before rivals arrive, though being first does not guarantee success.
Game Theory||The study of choices where your result depends partly on what other people choose, like deciding a move in a game.
Horizontal Integration||Growing by joining with or buying businesses doing a similar job, like a bakery buying another bakery.
Just-in-Time|JIT|Getting or making items close to when they are needed to reduce stored stock, which requires dependable suppliers and timing.
Kaizen||Making small, ongoing improvements with help from people across the organization, like finding a slightly easier way to pack orders each week.
Lean Management||Improving how work flows and removing steps that use time or resources without adding value for customers.
Marginal Cost||The extra cost of making one more item, like the ingredients and extra work needed for one more sandwich.
Maslow's Hierarchy of Needs||A theory grouping needs from basics like food and safety to belonging and personal growth, though people do not follow one fixed order.
Matrix Organization||A structure where people answer along two lines, such as to both a department manager and a project manager.
McKinsey 7-S Framework||A way to check how seven business parts fit together: strategy, structure, systems, shared values, skills, leadership style, and staff.
Network Effect||When a product's usefulness changes as more people use it, like a messaging app becoming more useful when friends join.
Objectives and Key Results|OKR|A way to set goals by pairing what you want to achieve with measurable results that show whether you got there.
Opportunity Cost||The best thing you give up when choosing something else, like missing a movie because you chose to spend that time playing football.
Organizational Culture||The shared habits, values, and expectations that shape how people behave at work, like whether asking questions is welcomed.
Pareto Principle||The idea that a small number of causes often explain a large share of results, commonly pictured as 80/20 rather than an exact rule.
PESTLE Analysis||Checking how politics, the economy, society, technology, laws, and the environment could affect a business.
Porter's Five Forces||A way to study competition by looking at rivals, new sellers, replacement products, suppliers' power, and customers' power.
Price Discrimination||Charging different prices for the same or similar thing when the difference is not fully explained by different costs.
Principal-Agent Problem||When someone hired to act for another person has different interests and more information, making it hard to know whose goals they serve.
Resource-Based View|RBV|The idea that a business can gain an advantage from valuable skills and resources that rivals find hard to copy.
Scenario Planning||Thinking through several possible futures so a business can prepare, like planning for both a rainy season and a dry one.
Sensitivity Analysis||Changing the guesses in a calculation to see which ones have the biggest effect on the answer.
Servant Leadership||Leading by helping others learn, solve problems, and do their best work, rather like a captain supporting the whole team.
Six Sigma||A method for improving work by using measurements and statistics to reduce mistakes and unwanted differences in results.
Strategic Alliance||An agreement between separate businesses to work toward shared goals while each keeps its own identity and ownership.
Sunk Cost||Time or money already spent that you cannot get back, so the next choice should focus on future costs and benefits.
SWOT Analysis||Listing strengths and weaknesses inside a business, plus opportunities and threats outside it, to help make plans.
Synergy||When working together creates more value than working separately, like two businesses sharing skills to build a better product.
Theory of Constraints|TOC|Improving a whole process by finding and addressing what limits it most, like fixing the slowest step in a production line.
Total Addressable Market|TAM|An estimate of all possible sales for a product if it served every relevant customer in a clearly defined market.
Total Quality Management|TQM|Making quality everyone's job and continually improving how work is done to serve customers better.
Transaction Cost||The extra cost of making a deal happen, like searching for a seller, agreeing terms, or checking that promises are kept.
Value Chain||The connected activities that help a business create and deliver something useful, from getting materials to supporting customers.
VRIO Framework||Checking whether a resource is valuable, rare, hard to copy, and supported by the organization to see whether it can help a business compete.
Zero-Based Budgeting|ZBB|Planning spending by explaining why each activity needs money this time, instead of simply copying last year's budget.
Adverse Selection||When one side knows more before a deal and that shapes who joins, like insurance attracting people who privately know they face higher risks.
Anchoring Bias||Letting the first number or idea you hear influence you too much, like judging every price against the first expensive one.
Ansoff Matrix||A planning grid with four ways to grow: sell existing or new products to existing or new markets.
Availability Bias||Thinking something is more common because examples are easy to remember, like fearing plane crashes after seeing one in the news.
BCG Growth-Share Matrix||A grid that groups products by market growth and their share compared with rivals, helping discuss where to invest resources.
Bounded Rationality||Making decisions with limited time, information, and thinking power, so people often settle for something good enough.
Capacity Utilization||How much of the available ability to produce or serve is being used, like filling 80 of 100 possible seats.
Centralization||Keeping most decision power near the top of an organization, like a head office choosing rules for every shop.
Comparative Advantage||Being able to make something while giving up less of another thing than someone else would, which can make trading helpful.
Complementary Goods||Things people often use together, like printers and ink, so a change affecting one can change demand for the other.
Contingency Theory||The idea that the best way to manage depends on the situation, like using different plans for beginners and experienced workers.
Critical Path Method|CPM|Finding the longest chain of tasks that must happen in order, because a delay there can delay the whole project.
Decentralization||Sharing decision power with local teams or lower levels, like letting each shop manager choose some of the stock.
Delphi Method||Asking experts questions in several rounds, usually privately, and sharing summaries so they can rethink and refine their answers.
Dynamic Capabilities||A business's ability to notice changes, act on opportunities, and rearrange its skills and resources as conditions change.
Economic Order Quantity|EOQ|A calculation estimating an order size that balances the cost of placing orders with the cost of storing stock, under simplifying assumptions.
Economies of Scope||Saving money by making different products together, like a bakery using the same kitchen for bread and cookies.
Equity Theory||The idea that people judge fairness by comparing what they contribute and receive with what others contribute and receive.
Escalation of Commitment||Continuing to pour time or money into a failing choice because you already spent so much on it.
Expectancy Theory||The idea that people try harder when they believe effort can improve results, results can bring rewards, and those rewards matter to them.
Externality||A side effect on people outside a deal, like factory smoke bothering neighbors who did not buy or sell anything.
Groupthink||When a group wants agreement so much that people avoid questioning ideas, pointing out problems, or suggesting other choices.
Herzberg's Two-Factor Theory||A theory separating things that prevent job unhappiness, like fair conditions, from things that build satisfaction, like achievement and responsibility.
Hofstede's Cultural Dimensions||A framework comparing broad value patterns across national cultures, which cannot tell you exactly how any one person thinks or acts.
Integrative Negotiation||Looking for a deal that helps everyone by understanding their needs and trading things each side values differently.
Job Enrichment||Making work more meaningful by giving a person more responsibility, freedom, or involvement in completing a whole task.
Learning Curve||How doing a task repeatedly can change the time, cost, or effort needed, often improving performance as experience grows.
Little's Law||In a stable system, average items inside equal average arrivals per time period multiplied by average time spent there, using matching units.
Loss Aversion||Feeling the pain of losing something more strongly than the pleasure of gaining the same amount, which can affect choices.
Make-or-Buy Decision||Choosing whether to do work yourself or pay someone else, considering costs, available time, quality, and long-term needs.
Marginal Revenue||The extra sales money gained from selling one more item, allowing for any price changes affecting other sales.
Moral Hazard||When someone takes different risks because another person bears some consequences and cannot fully watch or control what they do.
Nash Equilibrium||A set of choices where no one can improve their own result by changing only their choice while everyone else stays the same.
Organizational Ambidexterity||A business's ability to improve what it already does while also exploring new products, skills, and ways of working.
Psychological Safety||Feeling able to ask questions, admit mistakes, or share ideas with your team without being shamed or punished for speaking up.
RACI Matrix|RACI|A chart showing who does the work, who answers for the result, who gives advice, and who needs updates.
Real Options||The value of keeping choices open in a business decision, like being able to wait, expand a project, or stop it later.
Regression Analysis||A number-based way to study how an outcome relates to other factors, though a relationship alone does not prove one causes another.
Safety Stock||Extra stock kept in case demand is higher or deliveries are later than expected, like keeping spare flour for a busy weekend.
Span of Control||How many people report directly to one manager, which affects how much attention and support each may receive.
Statistical Process Control|SPC|Tracking measurements over time to spot unusual changes in a process, like checking whether a machine suddenly fills bottles unevenly.
Substitute Goods||Products that can meet a similar need, like taking a bus instead of a train when the train gets more expensive.
Systems Thinking||Looking at how parts connect and affect each other over time, instead of judging each part on its own.
Transformational Leadership||Inspiring people with a shared goal, helping them grow, and encouraging them to find better ways to work.
Value Stream Mapping|VSM|Drawing the steps that move materials and information toward a customer, making waiting, repeated work, and other problems easier to spot.
Zone of Possible Agreement|ZOPA|The range of deals everyone would prefer to their best other choices; if those ranges do not overlap, there may be no workable deal.
`;

const accounting = `
Absorption Costing||Counting all factory costs in the cost of products, including shared fixed costs like factory rent, with some staying in stock until items sell.
Account||A separate record for one kind of money item, like cash, sales, or rent, showing changes and the amount left.
Accounting Cycle||The repeating steps of recording business activity, checking and adjusting records, preparing reports, and finishing the books for a period.
Accounting Equation||The rule that assets equal liabilities plus owners' equity: what a business owns equals what it owes plus the owners' part.
Accounting Estimate||An informed guess needed for the books, like how many years a delivery van will be useful.
Accounting Period||The stretch of time covered by a set of accounts, like one month, three months, or one year.
Accounting Policy||A method or rule a business chooses within the accounting rules for recording and reporting its financial activities.
Accrued Expense||A cost a business already owes but has not paid yet, like wages earned by workers before payday.
Accrued Revenue||Money a business has earned but has not collected yet, like payment for work already finished but not yet billed.
Accumulated Depreciation||The total cost of a physical long-lasting asset already counted as depreciation over time, which reduces its value in the books.
Adjusted Trial Balance||A list of account balances after end-of-period corrections and updates, used to help prepare the financial reports.
Adjusting Entry||An update to the books so income and costs belong to the right period, like recording unpaid wages at month-end.
Aging of Receivables||Sorting money customers owe by how long it has been unpaid, helping a business see which bills may be hard to collect.
Allowance for Doubtful Accounts||An estimated amount of customer debts a business may not collect, recorded to reduce the value of money customers owe.
Audit||A careful check of records or processes against agreed rules, like checking whether financial reports are fairly prepared.
Audit Trail||The records that let someone trace a reported number back to its original documents and see what happened along the way.
Bad Debt Expense||The cost recorded when a business expects some money owed by customers will not be collected.
Bank Reconciliation||Comparing a business's cash records with its bank statement and explaining differences, like payments the bank has not processed yet.
Bookkeeping||Keeping organized records of a business's money activities, like sales, purchases, payments, and money still owed.
Budget Variance||The difference between what was planned in a budget and what actually happened, like spending more on supplies than expected.
Capitalization||Recording a qualifying cost as an asset to use over time instead of counting the whole amount as an expense immediately.
Cash-Basis Accounting||Recording income when cash is received and expenses when cash is paid, rather than when work happens or bills arise.
Chart of Accounts|COA|The organized list of account names and numbers a business uses to sort its financial records.
Closing Entry||An end-of-period record that clears temporary accounts, such as sales and expenses, and moves their results into the appropriate lasting accounts.
Activity-Based Costing|ABC|Sharing business costs among products based on the activities they use, like assigning more setup costs to products needing more machine setups.
Comparative Financial Statements||Financial reports showing different periods side by side, making changes in things like sales, costs, and assets easier to see.
Generally Accepted Accounting Principles|GAAP|The accepted accounting rules for a particular place, often referring to US rules, that guide how businesses prepare financial reports.
Contingent Liability||A possible obligation depending on what happens later, or one not recorded because the accounting rules' conditions are not met, such as some lawsuits.
Contra-Asset Account||An account that reduces an asset's recorded value, like accumulated depreciation reducing the book value of a van.
Contra Account||An account that reduces a related account's balance, like a separate record of sales returns reducing total sales.
International Financial Reporting Standards|IFRS|A set of accounting standards used in many countries to help businesses prepare understandable and comparable financial reports.
Cost Accounting||Working out what products, services, or activities cost so a business can plan, control spending, and make decisions.
Cost Allocation||Sharing a common cost among products, teams, or jobs using a chosen rule, like dividing rent based on floor space used.
Cost Center||A part of a business tracked mainly for its costs, like a support department, rather than for the sales it earns.
Cost Driver||Something that helps explain why a cost changes, like the number of deliveries affecting delivery spending.
Cost Object||Whatever you want to measure the cost of, like one product, one customer, one job, or one department.
Cost-Volume-Profit Analysis|CVP|Studying how costs, selling prices, and the number of items sold affect profit, including how many sales cover all costs.
Credit||An entry on the right side of an account, which increases some account types and decreases others; it does not always mean money coming in.
Current Asset||Cash or something a business expects to use, sell, or turn into cash within its normal operating cycle or roughly a year.
Current Liability||An obligation normally due within the operating cycle or roughly a year, like a supplier bill due next month.
Debit||An entry on the left side of an account, which increases some account types and decreases others; it does not always mean money going out.
Deferred Tax Asset|DTA|An accounting amount for a tax benefit that may reduce future tax bills, recorded only when the relevant rules allow it.
Deferred Tax Liability|DTL|An accounting amount for income tax expected to become payable later because accounting values and tax values differ.
Direct Labor||The cost of workers' time that can be traced to making a product or completing a specific job.
Direct Materials||Materials that become part of a product and can be traced to it, like wood used to build a table.
Double-Entry Bookkeeping||Recording each transaction with matching total debits and credits in at least two accounts, so the books stay balanced.
Expense||A cost counted against a period's income, like the rent used up while running a shop that month.
External Audit||A check by an independent outside auditor who gives an opinion on whether financial reports meet the relevant reporting rules.
Fair Value||The price for selling an asset or transferring an obligation in a normal deal between market participants on the measurement date.
First-In, First-Out|FIFO|An inventory costing method that treats the oldest costs as belonging to the first items sold, even if different physical items leave first.
Financial Accounting||Recording business activity and preparing financial reports mainly for people outside the business, such as investors and lenders.
Financial Statements||The main reports showing a business's financial position, performance, and cash movements, along with notes explaining important details.
Finished Goods||Products that are fully made and ready for customers to buy, like boxed shoes waiting in a warehouse.
Fiscal Year||The twelve-month period a business uses for its yearly accounts, which does not have to start in January.
Flexible Budget||A budget adjusted to the actual amount of work or sales, making planned and actual costs easier to compare fairly.
General Journal||A date-ordered record of accounting entries, showing which accounts change, by how much, and why.
General Ledger|GL|The main collection of a business's accounts and balances, bringing recorded transactions together for financial reports.
Going Concern||The assumption that a business will keep operating for the foreseeable future, rather than needing to close soon.
Historical Cost||Recording something using the amount from its original transaction, with later changes made when the accounting rules require them.
Income Tax Expense||The income tax cost counted in a period's profit calculation, which can differ from the tax cash actually paid.
Indirect Cost||A cost that cannot easily be traced to one specific product or job, like electricity shared by a whole workshop.
Intangible Asset||An identifiable asset without a physical form, like certain patents or software, that meets the accounting rules for being recorded.
Internal Controls||Checks and routines that help protect assets, keep records reliable, and follow rules, like requiring approval before large payments.
Job Order Costing||Tracking the costs of each separate job or batch, like recording materials and work used for one custom kitchen.
Journal Entry||A written accounting record of a transaction or adjustment, showing the accounts changed and matching debit and credit amounts.
Last-In, First-Out|LIFO|An inventory costing method treating the newest costs as sold first; US rules may allow it, but IFRS inventory rules do not.
Manufacturing Overhead||Factory costs beyond direct materials and direct production work, like factory rent, machine wear, and supervisors' pay.
Matching Principle||Counting related costs with the income or period they help produce, while still following the rules for recording assets and obligations.
Materiality||Whether information is important enough that leaving it out or getting it wrong could change someone's decision about the financial reports.
Net Realizable Value|NRV|For stock, the expected selling price minus the costs still needed to finish it and make the sale.
Normal Balance||The debit or credit side where an account usually increases, like cash normally increasing with a debit.
Notes Payable||Money a business owes under written promises to repay specified amounts, often with interest and a due date.
Notes Receivable||Money others owe a business under written promises to repay specified amounts, often with interest and a due date.
Period Cost||A cost counted as an expense for the relevant period instead of being stored in product inventory, like office salaries.
Periodic Inventory System||Checking stock and working out the cost of goods sold at intervals, often using a physical count instead of updating after every sale.
Managerial Accounting||Preparing numbers and other information for managers inside a business to help them plan, control work, and make choices.
Perpetual Inventory System||Updating stock records whenever goods are bought, sold, or moved, while still using physical counts to catch mistakes or losses.
Petty Cash||A small amount of cash kept for minor business purchases, like stamps, with receipts to track how it is used.
Posting||Moving information from accounting entries into the relevant accounts so their balances show the recorded changes.
Prepaid Expense||Something paid for before its benefit is used, like a year's insurance paid upfront and counted as an expense month by month.
Process Costing||Adding costs by production stage and averaging them across similar items, like thousands of identical bottles moving through a factory.
Product Cost||A cost included in stock until the goods sell, such as a manufacturer's materials, direct production work, and factory overhead.
Property, Plant, and Equipment|PP&E|Physical things a business uses over more than one period, like buildings, machines, delivery trucks, and equipment.
Raw Materials||The basic supplies waiting to become products, like flour for bread or wood for furniture.
Reconciliation||Comparing records with each other or with supporting evidence, then explaining or fixing differences between them.
Residual Value||The estimated amount an asset could be sold for at the end of its useful life, after paying disposal costs.
Revenue Recognition||Deciding when and how much sales income to record, often as promised goods or services reach the customer rather than when cash arrives.
Reversing Entry||An entry at the start of a new period that undoes a selected earlier adjustment to make later routine recording easier.
Segregation of Duties||Giving different people responsibility for approving actions, handling assets, and keeping records, so one person cannot easily hide a mistake or theft.
Source Document||An original record supporting a transaction, like a receipt, invoice, or bank statement used to back up an accounting entry.
Standard Costing||Using planned costs for products or work, then comparing them with actual costs to see what needs investigating.
Statement of Cash Flows||A report showing cash coming in and going out from running the business, buying or selling investments, and raising or repaying funding.
Statement of Changes in Equity||A report showing how the owners' stake changed, including profit, losses, money owners added, and payments made to them.
Straight-Line Depreciation||Spreading an asset's cost minus its expected end value evenly over the years the business expects to use it.
Subsidiary Ledger||A detailed set of records supporting a main account, like individual customers' unpaid bills adding up to total accounts receivable.
T-Account||A simple T-shaped picture of an account, with debits on the left and credits on the right, used to understand entries.
Temporary Account||An account that collects activity for one reporting period and is then cleared, like a sales or expense account.
Trial Balance||A list checking that total debit balances equal total credit balances, though matching totals do not prove every record is correct.
Weighted-Average Cost||A way to cost stock by dividing the total cost of available items by their total number to get an average cost per item.
Work in Process|WIP|Products that have started being made but are not finished, including the materials, work, and factory costs added so far.
`;

export const categories = ['Finance', 'Business', 'MBA', 'Accounting', 'Investing', 'Management', 'Sales', 'Marketing', 'Board of Directors Essentials', 'Venture Capital'];
export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export const terms = [
  ...parse(finance, 'Finance'),
  ...parse(business, 'Business'),
  ...parse(mba, 'MBA'),
  ...parse(accounting, 'Accounting'),
  ...parse(investing, 'Investing'),
  ...parse(management, 'Management'),
  ...parse(sales, 'Sales'),
  ...parse(marketing, 'Marketing'),
  ...parse(board, 'Board of Directors Essentials'),
  ...parse(ventureCapital, 'Venture Capital'),
].sort((a, b) => a.name.localeCompare(b.name));

function parse(text, category) {
  return text.trim().split('\n').map(line => {
    const [name, abbreviation, definition] = line.split('|');
    return { id: slugify(name), name, abbreviation, definition, category };
  });
}

export function normalize(value) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function filterTerms({ query = '', category = 'All', letter = 'All', ids = null } = {}) {
  const needle = normalize(query);
  const exactAbbreviation = needle && terms.some(term => term.abbreviation && normalize(term.abbreviation) === needle);
  return terms.filter(term =>
    (category === 'All' || term.category === category) &&
    (letter === 'All' || term.name[0].toUpperCase() === letter) &&
    (!ids || ids.includes(term.id)) &&
    (!needle || (exactAbbreviation ? normalize(term.abbreviation) === needle : normalize(`${term.name} ${term.abbreviation}`).includes(needle)))
  );
}

export function dailyTerm(date = new Date()) {
  const seed = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return terms[seed % terms.length];
}
