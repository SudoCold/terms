import investing from './investing.js';
import management from './management.js';
import sales from './sales.js';
import marketing from './marketing.js';
import board from './board.js';
import ventureCapital from './venture-capital.js';

// Original, plain-language explanations. Categories indicate the primary area of study.
const finance = `
Accounts Payable|AP|Accounts payable is the money a business owes its suppliers for goods or services it has received but has not yet paid for.
Accounts Receivable|AR|Accounts receivable is the money customers owe a business for goods or services already delivered on credit.
Accrual Accounting||Accrual accounting records revenue when it is earned and expenses when they are incurred, regardless of when cash changes hands.
Amortization||Amortization spreads the cost of an intangible asset over its useful life, or describes paying down a loan through scheduled installments.
Annual Percentage Rate|APR|The annual percentage rate expresses the yearly cost of borrowing as a percentage, including interest and certain fees as required by the applicable rules.
Asset||An asset is a resource controlled by a business or person that is expected to provide future economic benefits.
Asset Allocation||Asset allocation is the way an investment portfolio is divided among asset classes such as stocks, bonds, and cash.
Balance Sheet||A balance sheet shows a company's assets, liabilities, and shareholders' equity at a specific point in time.
Bear Market||A bear market is a sustained period of declining market prices, commonly described for stock indexes as a fall of at least 20% from a recent high.
Beta||Beta measures how sensitive an investment's returns have historically been to movements in a chosen market benchmark.
Bond||A bond is a debt investment through which an investor lends money to an issuer in exchange for agreed payments and repayment terms.
Book Value||Book value is an asset's carrying amount in accounting records; for a company, it commonly means total assets minus total liabilities.
Bull Market||A bull market is an extended period in which market prices generally rise, often accompanied by investor optimism.
Capital Expenditure|CapEx|A capital expenditure is money spent to acquire, improve, or extend the useful life of a long-term asset, such as equipment or a building.
Capital Gain||A capital gain is the increase in an asset's value above its purchase cost, usually described as realized when the asset is sold.
Cash Flow||Cash flow is the movement of cash into and out of a business or investment over a period of time.
Compound Interest||Compound interest is interest earned or charged on both the original principal and previously accumulated interest. Over time, this makes a balance grow faster than it would with simple interest at the same positive rate.
Cost of Capital||The cost of capital is the return that providers of debt and equity require to fund a business, reflecting the risk they take.
Cost of Goods Sold|COGS|The cost of goods sold is the direct cost of the products a business sells during a period, including costs such as materials and production labor.
Current Ratio||The current ratio compares a company's current assets with its current liabilities to help assess its ability to meet short-term obligations.
Debt-to-Equity Ratio|D/E|The debt-to-equity ratio compares a company's debt with its shareholders' equity to show how much it relies on borrowing relative to owners' capital. Analysts may define debt differently, so comparisons should use a consistent calculation.
Depreciation||Depreciation allocates the cost of a tangible long-term asset over its estimated useful life rather than recording the entire cost as an immediate expense.
Discount Rate||A discount rate is the rate used to convert future cash flows into their present value, reflecting factors such as time and risk.
Discounted Cash Flow|DCF|Discounted cash flow is a valuation method that estimates what future cash flows are worth today by applying a discount rate.
Diversification||Diversification spreads investments across different assets or exposures to reduce concentration risk. It does not eliminate the possibility of loss.
Dividend||A dividend is a distribution a company makes to its shareholders, often in cash and sometimes in additional shares.
Dividend Yield||Dividend yield expresses a stock's annual dividend per share as a percentage of its current share price.
Earnings per Share|EPS|Earnings per share measures the profit attributable to each weighted-average common share outstanding during a reporting period.
EBIT||Earnings before interest and taxes measures profit before financing costs and income tax expenses are deducted.
EBITDA||Earnings before interest, taxes, depreciation, and amortization is a profit measure that excludes those expenses. It is not the same as cash flow.
Enterprise Value|EV|Enterprise value measures the value of a business to its capital providers, commonly calculated as equity value plus debt and other relevant claims, less cash.
Equity||Equity is the residual ownership interest in an entity after its liabilities are subtracted from its assets.
Exchange-Traded Fund|ETF|An exchange-traded fund pools investors' money into a portfolio whose shares trade on an exchange during the trading day.
Free Cash Flow|FCF|Free cash flow commonly means operating cash flow minus capital expenditures, indicating the cash left after investment in long-term operating assets.
Gross Profit||Gross profit is revenue minus the cost of goods sold, before operating expenses, financing costs, and taxes are deducted.
Hedging||Hedging uses an offsetting position or arrangement to reduce exposure to a particular financial risk.
Income Statement||An income statement reports a business's revenue, expenses, and profit or loss over a specified period.
Inflation||Inflation is a sustained increase in the general level of prices, which reduces the purchasing power of money over time.
Initial Public Offering|IPO|An initial public offering is the first time a company offers its shares to the public through a public offering process.
Interest Coverage Ratio||The interest coverage ratio compares a company's earnings before interest and taxes with its interest expense to assess its ability to service that expense.
Internal Rate of Return|IRR|The internal rate of return is a discount rate that makes an investment's net present value equal to zero. Some cash-flow patterns produce multiple rates or no meaningful rate.
Leverage||Leverage is the use of borrowed money or other financial exposure to amplify potential returns, while also amplifying potential losses.
Liability||A liability is a present obligation of a person or business that is expected to require the transfer of economic resources.
Liquidity||Liquidity describes how easily an asset can be converted into cash without a significant loss in value, or how readily a business can meet its near-term obligations.
Market Capitalization||Market capitalization is the total market value of a company's outstanding shares, calculated using its current share price.
Mutual Fund||A mutual fund pools money from investors to buy a portfolio of assets and generally issues or redeems shares at a calculated net asset value.
Net Asset Value|NAV|Net asset value is a fund's total assets minus its liabilities, often expressed per share by dividing by the shares outstanding.
Net Income||Net income is the profit remaining after a business deducts its expenses, interest, and taxes from its income for a period.
Net Present Value|NPV|Net present value is the present value of an investment's expected cash inflows minus the present value of its cash outflows, using a chosen discount rate.
Operating Cash Flow|OCF|Operating cash flow is the net cash generated or used by a business's principal operating activities during a period.
Operating Expense|OpEx|An operating expense is a cost incurred in running a business's ordinary operations, such as rent, administration, or marketing.
Portfolio||A portfolio is a collection of investments held by an individual or organization.
Present Value|PV|Present value is the amount a future sum of money or series of cash flows is worth today after discounting at a specified rate.
Price-to-Book Ratio|P/B|The price-to-book ratio compares a company's market value of equity with its book value of equity.
Price-to-Earnings Ratio|P/E|The price-to-earnings ratio compares a company's share price with its earnings per share. It describes how much investors pay for each unit of annual earnings and is generally not meaningful when earnings are zero or negative.
Principal||Principal is the original amount borrowed or invested, excluding interest or subsequent investment returns.
Quick Ratio||The quick ratio compares a company's most liquid current assets, usually excluding inventory and prepayments, with its current liabilities.
Return on Assets|ROA|Return on assets measures how much profit a business generates relative to its assets, commonly calculated using net income and average total assets.
Return on Equity|ROE|Return on equity measures profit relative to shareholders' equity, commonly calculated using net income and average equity.
Return on Investment|ROI|Return on investment compares an investment's net gain with its cost and is usually expressed as a percentage.
Risk Premium||A risk premium is the additional expected return investors require for taking risk above a chosen benchmark, often a risk-free rate.
Time Value of Money||The time value of money is the principle that money available today can be worth more than the same amount received later because it can earn a return.
Weighted Average Cost of Capital|WACC|The weighted average cost of capital combines a company's cost of equity and after-tax cost of debt according to their proportions in its capital structure.
Working Capital||Working capital is current assets minus current liabilities and provides a broad indication of the resources available for day-to-day operations.
Yield to Maturity|YTM|Yield to maturity is the discount rate that equates a bond's current price with the present value of its promised future payments. Realizing that return assumes payments occur as promised and coupons can be reinvested at that rate.
Annual Percentage Yield|APY|Annual percentage yield measures the effective annual return on a deposit, including the effect of compounding at the stated rate. It assumes the money remains deposited for the full year.
Arbitrage||Arbitrage seeks to profit from price differences for the same or equivalent assets in different markets. Trading costs, execution delays, and imperfect matches can prevent an apparent opportunity from being profitable.
Basis Point|bp|A basis point is one hundredth of a percentage point. An interest rate that rises from 4.00% to 4.25% has increased by 25 basis points.
Capital Budgeting||Capital budgeting is the process of evaluating and selecting long-term investments, such as a new factory or software system, based on their expected costs, cash flows, and risks.
Capital Structure||Capital structure is the mix of debt, equity, and other financing a business uses to fund its assets and activities.
Cash Conversion Cycle|CCC|The cash conversion cycle estimates the number of days cash is tied up in operations. It adds inventory days and receivable days, then subtracts payable days.
Collateral||Collateral is an asset pledged to support a borrowing arrangement. If the borrower defaults, the lender may have a right to take or sell that asset under the agreement.
Coupon Rate||A coupon rate is a bond's stated annual interest payment expressed as a percentage of its face value. It can differ from the return implied by the bond's current market price.
Credit Risk||Credit risk is the possibility of loss because a borrower or counterparty fails to meet an agreed financial obligation.
Current Yield||Current yield is a bond's annual coupon payment divided by its current market price. It excludes gains or losses from price changes and repayment at maturity.
Debt Service Coverage Ratio|DSCR|The debt service coverage ratio compares cash or income available for debt payments with the principal and interest due over a period. The numerator varies by lending agreement and type of business.
Deferred Revenue||Deferred revenue is a liability arising when a business receives payment before it has delivered the promised goods or services. It becomes revenue as the relevant obligations are satisfied.
Dilution||Dilution occurs when issuing additional shares or potential shares reduces existing owners' proportionate ownership or earnings per share, depending on the measure being discussed.
Duration||Duration measures a bond's timing of cash flows or its sensitivity to changes in yields, depending on the version used. Modified duration approximates percentage price sensitivity for a small yield change.
Effective Interest Rate|EIR|An effective interest rate reflects the impact of compounding and, in some accounting or lending contexts, relevant fees and cash-flow timing. Comparisons require the same calculation basis.
Expense Ratio||An expense ratio expresses a fund's annual operating expenses as a percentage of its average net assets. It does not necessarily include every cost an investor pays.
Financial Modeling||Financial modeling builds a numerical representation of a business or investment to estimate outcomes under stated assumptions. A model's usefulness depends on the quality of its inputs and structure.
Forward Contract||A forward contract is an agreement between parties to buy or sell an asset at a specified future date and price. Customized terms can create counterparty and liquidity risks.
Futures Contract||A futures contract is a standardized agreement traded on an exchange to buy or sell an underlying asset or settle its value on specified terms. Margin requirements can produce cash demands before expiration.
Goodwill||Goodwill is an asset recognized in a business acquisition when the purchase consideration and other required amounts exceed the fair value of identifiable net assets acquired. It reflects benefits that cannot be recognized separately.
Impairment||Impairment is a reduction in an asset's recorded value when that value exceeds the amount supported by the applicable recoverability test. The test depends on the asset and accounting framework.
Index Fund||An index fund seeks to track the performance of a specified market index by holding a representative portfolio. Fees and tracking differences can cause its returns to differ from the index.
Inventory Turnover||Inventory turnover measures how often a business sells and replaces its inventory during a period, commonly calculated as cost of goods sold divided by average inventory.
Leveraged Buyout|LBO|A leveraged buyout is the acquisition of a business using a substantial amount of borrowed money. Cash flows and assets of the acquired business often support the financing.
Net Debt||Net debt commonly means interest-bearing debt minus cash and cash equivalents. Analysts may include other items, so comparisons should state the calculation used.
Option||An option gives its buyer the right, without the obligation, to buy or sell an underlying asset at a specified price under agreed terms. The seller takes on the corresponding obligation if the option is exercised.
Payback Period||The payback period is the time an investment takes to recover its initial outlay through cash inflows. The basic version ignores the time value of money and cash flows after recovery.
Preferred Stock||Preferred stock is equity that usually has priority over common stock for dividends and distributions on liquidation. Voting rights, redemption features, and dividend terms vary by issue.
Profitability Index|PI|The profitability index divides the present value of an investment's expected cash inflows by the present value of its cash outflows. A value above one indicates a positive net present value at the chosen discount rate.
Retained Earnings||Retained earnings is the cumulative profit kept in a business after distributions to owners and relevant adjustments. It is an equity balance and does not represent a separate pool of cash.
Return on Invested Capital|ROIC|Return on invested capital compares operating profit after tax with the capital invested in operations. Definitions of invested capital vary, so a consistent basis is essential for comparison.
Risk-Free Rate||A risk-free rate is a benchmark return intended to reflect minimal default risk for a specified currency and time horizon. It does not necessarily protect against inflation or changes in market value.
Solvency||Solvency is the ability of a business to meet its longer-term financial obligations. It is assessed using factors such as debt levels, assets, and sustainable cash generation.
Terminal Value||Terminal value estimates an investment's value beyond an explicit forecast period, often using a perpetual-growth assumption or an exit multiple. Small assumption changes can materially affect the valuation.
Yield Curve||A yield curve plots yields against maturities for debt instruments with comparable characteristics. Its shape reflects factors such as interest-rate expectations, risk premiums, and market supply and demand.
`;

const business = `
Acquisition||An acquisition occurs when one company purchases control of another business or buys selected assets from it.
Bootstrapping||Bootstrapping means building a business primarily with personal resources and revenue from customers rather than substantial outside funding.
Brand Equity||Brand equity is the added value a brand's name, associations, and reputation bring to a product or business.
Break-Even Point||The break-even point is the sales level at which total revenue equals total costs, so the business makes neither a profit nor a loss.
Business Model||A business model describes how an organization creates value for customers, delivers that value, and captures enough of it to sustain itself.
Business-to-Business|B2B|Business-to-business describes transactions in which one business sells goods or services to another business.
Business-to-Consumer|B2C|Business-to-consumer describes transactions in which a business sells goods or services directly to individual consumers.
Burn Rate||Burn rate measures how quickly a business spends cash, often reported monthly as either total cash spending or net cash outflow.
Churn Rate||Churn rate is the proportion of customers or recurring revenue a business loses over a period, measured against a defined starting base.
Competitive Advantage||A competitive advantage is a capability or position that allows a business to create more value or perform better than its rivals.
Contribution Margin||Contribution margin is revenue minus variable costs and shows how much is available to cover fixed costs and profit.
Conversion Rate||Conversion rate is the percentage of people who complete a desired action, such as purchasing, out of a defined group of visitors or prospects.
Core Competency||A core competency is a distinctive combination of skills and resources that helps an organization deliver valuable benefits to customers.
Customer Acquisition Cost|CAC|Customer acquisition cost is the sales and marketing spending attributable to acquiring customers divided by the number of new customers acquired in the same defined scope.
Customer Lifetime Value|CLV|Customer lifetime value estimates the economic value a customer will generate over their relationship with a business. Models differ in whether they use revenue, contribution, or discounted profit.
Customer Relationship Management|CRM|Customer relationship management is the process and supporting technology used to organize interactions with current and potential customers.
Distribution Channel||A distribution channel is the route through which a product or service reaches its final customer, directly or through intermediaries.
Due Diligence||Due diligence is a structured investigation of a business, transaction, or investment to verify information and understand relevant opportunities and risks.
E-Commerce||E-commerce is the buying and selling of goods or services through electronic networks, especially the internet.
Economies of Scale||Economies of scale occur when average cost per unit falls as production or operating scale increases over a relevant range.
Entrepreneurship||Entrepreneurship is the process of identifying an opportunity and organizing resources to create a venture under uncertainty.
Fixed Cost||A fixed cost remains unchanged in total as activity changes within a relevant range and time period, such as a contracted monthly rent.
Franchise||A franchise is a business arrangement that allows an operator to use another company's brand and operating system under agreed terms and fees.
Go-to-Market Strategy|GTM|A go-to-market strategy explains how a business will reach target customers, communicate its value, and sell a particular product or service.
Gross Margin||Gross margin is gross profit expressed as a percentage of revenue and shows the share of sales left after the cost of goods sold.
Inventory||Inventory consists of goods and materials a business holds for sale, production, or use in producing goods for sale.
Joint Venture|JV|A joint venture is an arrangement in which two or more parties collaborate on a business activity and share control, resources, or returns under agreed terms.
Key Performance Indicator|KPI|A key performance indicator is a measurable signal used to track progress toward an important business objective.
Lead Generation||Lead generation is the process of attracting and identifying potential customers who may be interested in a business's products or services.
Market Research||Market research gathers and analyzes information about customers, competitors, and market conditions to support business decisions.
Market Segmentation||Market segmentation divides a broad market into groups of customers who share relevant needs, characteristics, or behaviors.
Market Share||Market share is a business's portion of total sales in a defined market over a specified period, measured by revenue or units.
Merger||A merger combines two businesses into a single organization through an agreed transaction or legal structure.
Minimum Viable Product|MVP|A minimum viable product is an initial version of a product designed to test important assumptions with real users using the least effort needed to learn.
Net Profit Margin||Net profit margin is net income divided by revenue and expresses how much of each unit of sales remains as profit after expenses.
Outsourcing||Outsourcing is the practice of contracting an external provider to perform an activity that could otherwise be handled within the organization.
Overhead||Overhead consists of indirect costs that support a business's operations but cannot be conveniently traced to a specific product or service.
Pivot||A pivot is a significant change in a business's product, customer focus, or model based on new evidence or changing conditions.
Pricing Strategy||A pricing strategy is the approach a business uses to set and adjust prices in support of its customer positioning and commercial goals.
Product-Market Fit|PMF|Product-market fit describes a situation in which a product satisfies meaningful demand in a particular market.
Profit||Profit is the amount by which income exceeds the relevant costs during a period, with the precise meaning depending on which costs are included.
Recurring Revenue||Recurring revenue is income a business expects to receive repeatedly through ongoing customer relationships, such as subscriptions or service contracts.
Revenue||Revenue is income a business earns from its ordinary activities before the related expenses are deducted.
Runway||Runway estimates how long a business can continue operating before its available cash runs out if its net cash spending continues at an assumed rate.
Sales Funnel||A sales funnel describes the stages potential customers move through from first awareness to completing a purchase.
Scalability||Scalability is a business's ability to handle growth in demand or activity without a proportional increase in resources or costs.
Stakeholder||A stakeholder is a person or group that can affect an organization or is affected by its decisions and activities.
Supply Chain||A supply chain is the network of organizations, people, and processes involved in sourcing, producing, and delivering a product or service.
Target Market||A target market is the particular group of customers a business chooses to serve with its products and marketing efforts.
Unique Selling Proposition|USP|A unique selling proposition is the specific benefit or distinction a business presents as a compelling reason to choose its offering.
Unit Economics||Unit economics examines the revenue and costs associated with one defined unit of a business, such as a customer, order, or subscription.
Value Proposition||A value proposition explains the benefits an offering delivers to a target customer and why those benefits matter.
Variable Cost||A variable cost changes in total with a relevant level of business activity, such as materials used for each unit produced.
Venture Capital|VC|Venture capital is investment in privately held businesses with high growth potential, typically provided in exchange for an ownership stake.
Vertical Integration||Vertical integration occurs when a business controls multiple stages of its supply chain, such as manufacturing and retail distribution.
Annual Recurring Revenue|ARR|Annual recurring revenue estimates the yearly value of recurring customer contracts at a point in time. It generally excludes one-time fees and is a business metric rather than recognized accounting revenue.
Average Order Value|AOV|Average order value is sales revenue divided by the number of orders in a defined period. A consistent treatment of discounts, returns, and taxes makes comparisons more useful.
Backlog||A backlog is work or orders accepted but not yet completed. Its size can indicate future activity, although cancellations, delivery constraints, and contract terms affect how much becomes revenue.
Brand Positioning||Brand positioning is the place a business wants its brand to occupy in target customers' minds relative to alternatives.
Business Continuity Planning|BCP|Business continuity planning prepares an organization to maintain or restore essential activities during disruptions such as outages, supplier failures, or natural disasters.
Channel Conflict||Channel conflict arises when sales partners or routes to market compete in ways that undermine their shared commercial goals, such as a manufacturer undercutting its distributors.
Cohort Analysis||Cohort analysis compares groups that share a starting event or characteristic, such as customers acquired in the same month, to understand how their behavior changes over time.
Cross-Selling||Cross-selling encourages a customer to buy complementary products or services alongside an existing purchase, such as a maintenance plan with equipment.
Customer Retention Rate||Customer retention rate is the percentage of a starting customer group that remains at the end of a defined period. Newly acquired customers are excluded from that starting group.
Customer Success||Customer success is the coordinated work of helping customers achieve their intended outcomes from a product or service, supporting continued use and long-term relationships.
Demand Forecasting||Demand forecasting estimates future customer demand using data, assumptions, and judgment. It helps businesses plan inventory, staffing, and capacity.
Direct-to-Consumer|D2C|Direct-to-consumer describes a business selling its own products directly to end customers rather than relying primarily on wholesale or retail intermediaries.
Employee Turnover||Employee turnover measures departures from an organization over a period, often relative to average headcount. Voluntary and involuntary departures can reveal different management issues.
Enterprise Resource Planning|ERP|Enterprise resource planning connects core business processes, such as purchasing, production, and accounting, through integrated software and shared data.
Freemium||Freemium is a business model that offers a basic product without charge while charging for additional capabilities, capacity, or service.
Fulfillment||Fulfillment covers the steps needed to complete a customer order, including receiving it, picking and packing goods, shipping, and coordinating delivery.
Gross Merchandise Value|GMV|Gross merchandise value measures the total value of transactions through a platform over a period under a stated definition. It differs from the platform's own revenue, which may be only fees or commissions.
Ideal Customer Profile|ICP|An ideal customer profile describes the type of customer or organization most likely to gain value from an offering and be a good commercial fit.
Inbound Marketing||Inbound marketing attracts potential customers through useful content and experiences that encourage them to seek out a business.
Licensing||Licensing allows another party to use specified intellectual property, such as a brand or technology, in exchange for agreed compensation and subject to defined conditions.
Logistics||Logistics plans and manages the movement and storage of goods and related information from their origin to where they are needed.
Market Penetration||Market penetration describes increasing sales of existing products within an existing market, or measures how widely a product is used within its potential customer base.
Markup||Markup is the amount added to a product's cost to set its selling price, often expressed as a percentage of cost. It differs from margin, which uses selling price as its denominator.
Monthly Recurring Revenue|MRR|Monthly recurring revenue estimates the monthly value of recurring customer contracts at a point in time. Businesses should define how they treat discounts, upgrades, and cancellations.
Net Promoter Score|NPS|Net Promoter Score subtracts the percentage of detractors from the percentage of promoters in a recommendation survey. On the standard zero-to-ten scale, promoters score nine or ten and detractors score zero through six.
Net Revenue Retention|NRR|Net revenue retention compares recurring revenue from the same starting customer group across periods, including expansion, contraction, and churn. It excludes revenue from new customers.
Omnichannel||Omnichannel is an approach that connects sales and service channels so customers can move between them with a consistent experience.
Order-to-Cash|O2C|Order-to-cash is the end-to-end process from receiving a customer order through delivery, invoicing, and collecting payment.
Penetration Pricing||Penetration pricing sets a relatively low introductory price to attract customers and build adoption. Its success depends on whether later sales volumes and economics support the business.
Price Skimming||Price skimming starts with a relatively high price for a new offering and lowers it over time to reach additional customer segments.
Procurement||Procurement is the process of identifying needs, selecting suppliers, and acquiring goods or services on suitable commercial terms.
Product Lifecycle||The product lifecycle describes how a product's market position and sales may evolve through introduction, growth, maturity, and decline. Actual products do not always follow the same pattern.
Product Roadmap||A product roadmap communicates a product's intended direction, priorities, and major development goals over time. It guides decisions and may change as the team learns.
Purchase Order|PO|A purchase order is a buyer's document specifying goods or services requested from a supplier, including details such as quantities, prices, and delivery terms.
Revenue Operations|RevOps|Revenue operations coordinates sales, marketing, and customer success through shared processes, systems, and data to improve the customer journey and commercial performance.
Sales Pipeline||A sales pipeline is the set of active selling opportunities organized by their current stage. It helps teams manage follow-up, resources, and expected sales.
Service Level Agreement|SLA|A service level agreement defines expected service performance, how it will be measured, and the responsibilities or remedies that apply when targets are missed.
Share of Wallet||Share of wallet is the portion of a customer's spending in a defined product or service category that goes to a particular business.
Social Enterprise||A social enterprise uses commercial activity to pursue a social or environmental purpose alongside financial sustainability. Its ownership and profit-distribution arrangements can vary.
Strategic Partnership||A strategic partnership is a relationship in which organizations coordinate resources or activities to advance important business goals under agreed terms.
Switching Cost||A switching cost is the money, time, effort, or disruption a customer faces when moving from one supplier or product to another.
Total Cost of Ownership|TCO|Total cost of ownership estimates all relevant costs of acquiring, using, maintaining, and eventually disposing of an asset or service over its life.
Upselling||Upselling encourages a customer to choose a higher-value version, package, or quantity of an offering they are considering or already use.
Value-Based Pricing||Value-based pricing sets prices primarily according to the value customers perceive or receive, while also considering costs and competitive conditions.
Win Rate||Win rate is the proportion of sales opportunities won within a defined group or period. Teams should state whether the denominator includes only closed opportunities or all opportunities created.
`;

const mba = `
Agency Theory||Agency theory studies relationships in which one party delegates work to another and examines problems caused by differences in incentives or information.
Balanced Scorecard||A balanced scorecard translates strategy into linked objectives and measures across financial results, customers, internal processes, and learning and growth.
BATNA||The best alternative to a negotiated agreement is the most attractive course of action available if a negotiation does not result in a deal.
Benchmarking||Benchmarking compares an organization's performance or practices with relevant peers or standards to identify opportunities for improvement.
Blue Ocean Strategy||Blue ocean strategy seeks new market space by offering a distinctive combination of customer value and cost rather than competing only within existing industry boundaries.
Bottleneck||A bottleneck is the resource or stage whose limited capacity constrains the output of an overall process.
Capital Asset Pricing Model|CAPM|The capital asset pricing model estimates a security's expected return using a risk-free rate, its beta, and an assumed market risk premium.
Change Management||Change management is the structured approach used to help people and organizations move from their current ways of working to a desired future state.
Competitive Strategy||Competitive strategy is the set of choices a business makes about how and where to compete to achieve an advantageous position.
Confirmation Bias||Confirmation bias is the tendency to seek, interpret, or remember information in ways that support beliefs a person already holds.
Corporate Governance||Corporate governance is the system of oversight, rules, and relationships through which an organization is directed and held accountable.
Cost Leadership||Cost leadership is a competitive strategy that aims to achieve a lower cost position than rivals while delivering an acceptable offering to customers.
Decision Tree||A decision tree maps choices, uncertain events, and possible outcomes to help compare decisions and their expected consequences.
Design Thinking||Design thinking is an iterative approach to problem solving that emphasizes understanding users, framing problems, developing ideas, and testing possible solutions.
Differentiation||Differentiation is a strategy of offering features or benefits customers value as distinct from competing alternatives.
Disruptive Innovation||Disruptive innovation describes a process in which an offering gains a foothold in an overlooked or new market and improves over time to challenge established competitors.
Elasticity of Demand||Price elasticity of demand measures how strongly the quantity demanded responds to a change in price, expressed as the percentage change in quantity relative to the percentage change in price.
Emotional Intelligence|EQ|Emotional intelligence is the ability to recognize, understand, and manage emotions in oneself and in interactions with others.
Expected Value||Expected value is the probability-weighted average of the possible numerical outcomes of a decision or uncertain event.
First-Mover Advantage||First-mover advantage is a potential benefit a business gains by entering a market early, such as securing customer relationships or scarce resources.
Game Theory||Game theory studies strategic decisions in which each participant's outcome depends partly on the choices of other participants.
Horizontal Integration||Horizontal integration is expansion through combining with or acquiring businesses at a similar stage of the value chain.
Just-in-Time|JIT|Just-in-time is an operating approach that seeks to produce or receive items close to when they are needed, reducing inventory while requiring reliable coordination.
Kaizen||Kaizen is an approach to improvement that emphasizes ongoing, incremental changes involving people throughout an organization.
Lean Management||Lean management aims to increase customer value by improving flow and removing activities that consume resources without adding value.
Marginal Cost||Marginal cost is the additional cost of producing one more unit of output.
Maslow's Hierarchy of Needs||Maslow's hierarchy of needs is a motivational framework that groups human needs from basic survival to personal fulfillment. People do not necessarily experience these needs in a fixed sequence.
Matrix Organization||A matrix organization distributes authority across two dimensions, such as functions and projects, so employees may have more than one reporting relationship.
McKinsey 7-S Framework||The McKinsey 7-S framework examines how strategy, structure, systems, shared values, skills, style, and staff align within an organization.
Network Effect||A network effect occurs when the value of a product or service changes as more people use it, often increasing its usefulness to other users.
Objectives and Key Results|OKR|Objectives and key results is a goal-setting framework that pairs a clear objective with measurable outcomes used to assess progress.
Opportunity Cost||Opportunity cost is the value of the best alternative forgone when a choice is made.
Organizational Culture||Organizational culture is the shared pattern of values, assumptions, and behaviors that shapes how people work within an organization.
Pareto Principle||The Pareto principle is the observation that a large share of outcomes often comes from a relatively small share of causes, commonly illustrated as an 80-to-20 relationship rather than a universal rule.
PESTLE Analysis||PESTLE analysis examines political, economic, social, technological, legal, and environmental factors that may influence an organization.
Porter's Five Forces||Porter's five forces is a framework for analyzing industry competition through rivalry, new entrants, substitutes, supplier power, and buyer power.
Price Discrimination||Price discrimination means charging different prices for the same or similar offering when the differences are not fully explained by differences in cost.
Principal-Agent Problem||The principal-agent problem arises when a person acting on another's behalf has different interests and information, making it difficult to ensure their actions serve the principal.
Resource-Based View|RBV|The resource-based view explains competitive advantage through the resources and capabilities a firm controls, especially those that are valuable and difficult for rivals to reproduce.
Scenario Planning||Scenario planning explores several plausible future environments to help an organization prepare and test the resilience of its decisions.
Sensitivity Analysis||Sensitivity analysis examines how changes in one or more assumptions affect the results of a model or decision.
Servant Leadership||Servant leadership is an approach in which a leader prioritizes supporting and developing others so they can contribute effectively.
Six Sigma||Six Sigma is a structured approach to improving processes by using data and statistical methods to reduce variation and defects.
Strategic Alliance||A strategic alliance is a cooperative arrangement between independent organizations that pursue shared objectives while remaining separate entities.
Sunk Cost||A sunk cost is a cost already incurred that cannot be recovered and therefore should not determine a forward-looking choice between alternatives.
SWOT Analysis||SWOT analysis evaluates an organization's internal strengths and weaknesses alongside external opportunities and threats.
Synergy||Synergy occurs when combined activities or businesses create more value together than they would independently.
Theory of Constraints|TOC|The theory of constraints improves overall performance by identifying and addressing the factor that most limits a system's output.
Total Addressable Market|TAM|The total addressable market estimates the full revenue opportunity for an offering if it served all relevant demand within a defined market.
Total Quality Management|TQM|Total quality management is an organization-wide approach to continuously improving processes and customer satisfaction through participation and quality-focused practices.
Transaction Cost||A transaction cost is a cost of arranging or carrying out an exchange, such as searching for information, negotiating, or enforcing an agreement.
Value Chain||A value chain describes the activities through which a business creates and delivers value, including primary operations and supporting functions.
VRIO Framework||The VRIO framework assesses whether a resource is valuable, rare, difficult to imitate, and supported by the organization to help evaluate its potential for competitive advantage.
Zero-Based Budgeting|ZBB|Zero-based budgeting requires each budgeted activity and expense to be justified for the new period rather than automatically carrying forward the prior budget.
Adverse Selection||Adverse selection occurs when one party's private information affects who participates in a transaction, potentially leaving the less-informed party with an unfavorable mix of customers or risks.
Anchoring Bias||Anchoring bias is the tendency to rely too heavily on an initial number or piece of information when making a later judgment.
Ansoff Matrix||The Ansoff matrix organizes growth options by existing or new products and markets: market penetration, market development, product development, and diversification.
Availability Bias||Availability bias is the tendency to judge how likely something is by how easily examples come to mind, rather than by representative evidence.
BCG Growth-Share Matrix||The BCG growth-share matrix classifies business units or products by market growth and relative market share to support portfolio discussions and resource allocation.
Bounded Rationality||Bounded rationality recognizes that people make decisions with limited information, time, and mental capacity, often choosing an acceptable option instead of finding a theoretical optimum.
Capacity Utilization||Capacity utilization compares actual output with a defined measure of available production or service capacity over a period.
Centralization||Centralization concentrates decision-making authority at higher levels of an organization. It can support consistency while limiting local discretion and response speed.
Comparative Advantage||Comparative advantage is the ability to produce a good or service at a lower opportunity cost than another producer. It can create gains from specialization and trade.
Complementary Goods||Complementary goods are products commonly used together, so demand for one can be affected by the price or availability of the other.
Contingency Theory||Contingency theory holds that effective management practices depend on the situation, including the organization's environment, tasks, and people.
Critical Path Method|CPM|The critical path method identifies the longest sequence of dependent project activities. A delay on that path delays the planned completion unless the schedule is adjusted.
Decentralization||Decentralization distributes decision-making authority to lower organizational levels or local units. It requires suitable information, capabilities, and accountability.
Delphi Method||The Delphi method gathers judgments from a panel through repeated rounds of questionnaires and feedback, usually anonymously, to refine estimates or explore uncertainty.
Dynamic Capabilities||Dynamic capabilities are an organization's abilities to sense change, pursue opportunities, and reconfigure its resources as conditions evolve.
Economic Order Quantity|EOQ|Economic order quantity estimates the order size that balances ordering and inventory-holding costs under assumptions such as steady demand and constant lead time.
Economies of Scope||Economies of scope occur when producing several products together costs less than producing them separately, for example by sharing facilities or distribution.
Equity Theory||Equity theory explains motivation through people's perceptions of fairness between their contributions and rewards relative to those of others.
Escalation of Commitment||Escalation of commitment is the tendency to continue investing in a troubled decision despite unfavorable evidence, often to justify earlier choices.
Expectancy Theory||Expectancy theory links motivation to beliefs that effort can improve performance, performance can lead to rewards, and those rewards are personally valuable.
Externality||An externality is a cost or benefit of an activity that affects people outside the transaction and is not fully reflected in its market price.
Groupthink||Groupthink occurs when pressure for agreement in a group discourages critical evaluation, dissent, or consideration of alternatives.
Herzberg's Two-Factor Theory||Herzberg's two-factor theory distinguishes working conditions that can cause dissatisfaction from factors, such as achievement and responsibility, that can support satisfaction and motivation.
Hofstede's Cultural Dimensions||Hofstede's cultural dimensions compare patterns of values across national cultures. They describe broad group-level tendencies and should not be used to predict every individual's behavior.
Integrative Negotiation||Integrative negotiation looks for agreements that improve outcomes for multiple parties by exploring interests, trade-offs, and opportunities to create value.
Job Enrichment||Job enrichment redesigns work to give people more responsibility, autonomy, and meaningful involvement in completing tasks.
Learning Curve||A learning curve describes how performance or unit cost changes as experience accumulates. Improvements depend on factors such as repetition, feedback, and process stability.
Little's Law||Little's law relates the average number of items in a stable system to their average arrival rate multiplied by their average time in the system. The measures must use consistent boundaries and units.
Loss Aversion||Loss aversion is the tendency to experience a loss more strongly than an equivalent gain, influencing how people evaluate risky choices.
Make-or-Buy Decision||A make-or-buy decision compares performing an activity internally with purchasing it from an outside provider, considering relevant costs, capacity, quality, and strategic consequences.
Marginal Revenue||Marginal revenue is the additional revenue generated by selling one more unit of output. It can differ from the unit's selling price when prices on other units also change.
Moral Hazard||Moral hazard occurs when a party takes different actions because another party bears some consequences and cannot fully observe or control those actions.
Nash Equilibrium||A Nash equilibrium is a set of strategies in which no participant can improve their own payoff by changing only their strategy while others keep theirs unchanged.
Organizational Ambidexterity||Organizational ambidexterity is the ability to improve existing operations while also exploring new capabilities, products, or business models.
Psychological Safety||Psychological safety is a shared belief that people can raise questions, report mistakes, and offer ideas without being punished or humiliated for speaking up.
RACI Matrix|RACI|A RACI matrix clarifies who is responsible for doing work, accountable for its outcome, consulted for input, and informed of progress on each activity.
Real Options||Real options apply the logic of financial options to business flexibility, such as the ability to delay, expand, or abandon an investment as new information arrives.
Regression Analysis||Regression analysis estimates how an outcome is associated with one or more explanatory variables. An observed statistical relationship alone does not establish causation.
Safety Stock||Safety stock is inventory held as a buffer against uncertainty in demand or replenishment time. More buffer can improve availability while increasing holding costs.
Span of Control||Span of control is the number of people who report directly to a manager. An appropriate span depends on task complexity, team experience, and available support.
Statistical Process Control|SPC|Statistical process control uses data over time, often on control charts, to distinguish routine process variation from signals that may need investigation.
Substitute Goods||Substitute goods serve similar customer needs, so buyers may switch between them as their relative prices or benefits change.
Systems Thinking||Systems thinking examines how parts of a whole interact through relationships, feedback, and delays, helping explain outcomes that isolated decisions can miss.
Transformational Leadership||Transformational leadership motivates people through a shared vision, personal development, and encouragement to rethink established approaches.
Value Stream Mapping|VSM|Value stream mapping diagrams the flow of materials and information needed to deliver an offering, helping identify waiting, rework, and other improvement opportunities.
Zone of Possible Agreement|ZOPA|The zone of possible agreement is the range of negotiation outcomes that all parties would prefer to their available alternatives. A deal may be impossible if their acceptable ranges do not overlap.
`;

const accounting = `
Absorption Costing||Absorption costing assigns all manufacturing costs, including fixed manufacturing overhead, to products. Some of those costs remain in inventory until the products are sold.
Account||An account is a record that groups increases, decreases, and the balance for a particular asset, liability, equity item, revenue, or expense.
Accounting Cycle||The accounting cycle is the sequence used to record transactions, adjust balances, prepare financial statements, and close the books for a reporting period.
Accounting Equation||The accounting equation states that assets equal liabilities plus equity. It expresses how an entity's resources are financed by creditors and owners.
Accounting Estimate||An accounting estimate is a monetary amount subject to measurement uncertainty, such as an asset's useful life or the expected loss on receivables. It may change as new information becomes available.
Accounting Period||An accounting period is the span of time covered by a set of financial reports, such as a month, quarter, or year.
Accounting Policy||An accounting policy is a principle, measurement basis, or practice an entity applies when preparing its financial statements under its reporting framework.
Accrued Expense||An accrued expense is a cost already incurred but not yet paid, such as wages earned by employees before payday. Recording it usually creates an expense and a liability.
Accrued Revenue||Accrued revenue is revenue earned before the related cash is received or the customer is billed. Recording it usually creates revenue and an asset.
Accumulated Depreciation||Accumulated depreciation is the total depreciation recorded against a tangible asset since it became available for use. It reduces the asset's reported carrying amount.
Adjusted Trial Balance||An adjusted trial balance lists ledger account balances after period-end adjustments have been posted. It provides the updated balances used to prepare financial statements.
Adjusting Entry||An adjusting entry updates accounts at the end of a reporting period for items such as accruals, prepayments, and depreciation so the statements reflect the appropriate period.
Aging of Receivables||Aging of receivables groups unpaid customer balances by how long they have been outstanding. It helps monitor collections and estimate amounts that may not be recovered.
Allowance for Doubtful Accounts||An allowance for doubtful accounts is a contra-asset account used to estimate the portion of receivables that may not be collected. It reduces gross receivables to their expected collectible amount.
Audit||An audit is a systematic examination of information and evidence against defined criteria. A financial statement audit supports an independent opinion and provides reasonable assurance rather than a guarantee of accuracy.
Audit Trail||An audit trail is the sequence of records that allows a transaction to be traced from its source through processing and into reported balances.
Bad Debt Expense||Bad debt expense records the cost of credit sales or receivables expected to be uncollectible under the applicable accounting method.
Bank Reconciliation||A bank reconciliation explains differences between an entity's cash records and its bank statement, including timing differences and errors. Necessary book adjustments are recorded separately.
Bookkeeping||Bookkeeping is the routine recording, classification, and organization of an entity's financial transactions.
Budget Variance||A budget variance is the difference between an actual result and the corresponding budgeted amount. Whether it is favorable depends on the measure and the business circumstances.
Capitalization||Capitalization records an eligible expenditure as part of an asset's cost rather than immediately as an expense. The cost is then recognized over time or when the asset is sold, used, or impaired.
Cash-Basis Accounting||Cash-basis accounting generally records revenue when cash is received and expenses when cash is paid. It can produce different period results from accrual accounting.
Chart of Accounts|COA|A chart of accounts is the organized list of account names and codes used in an entity's accounting system.
Closing Entry||A closing entry clears temporary accounts at the end of a reporting period and transfers their net effect into the appropriate equity accounts.
Activity-Based Costing|ABC|Activity-based costing assigns indirect costs using the activities that consume resources and the drivers of those activities. It can reveal differences in the cost of serving products or customers.
Comparative Financial Statements||Comparative financial statements present corresponding figures for more than one reporting period so readers can assess changes over time.
Generally Accepted Accounting Principles|GAAP|Generally accepted accounting principles are the accounting requirements and practices recognized in a particular jurisdiction. The abbreviation often refers to US GAAP, which differs in some respects from IFRS Accounting Standards.
Contingent Liability||A contingent liability concerns a possible obligation, or certain present obligations that are not recognized because of uncertainty about outflow or measurement. Recognition and disclosure depend on the applicable accounting framework.
Contra-Asset Account||A contra-asset account offsets a related asset account and normally has a credit balance. Accumulated depreciation and an allowance for doubtful accounts are common examples.
Contra Account||A contra account offsets another account and normally carries the opposite type of balance. It helps show an original amount and its reduction separately.
International Financial Reporting Standards|IFRS|International Financial Reporting Standards are accounting standards issued by the International Accounting Standards Board. Many jurisdictions use or adapt them for general-purpose financial reporting.
Cost Accounting||Cost accounting measures and analyzes the costs of products, services, and activities to support planning, control, inventory measurement, and decisions.
Cost Allocation||Cost allocation assigns shared or indirect costs to departments, products, or other cost objects using a selected basis. The basis should reflect the purpose of the analysis.
Cost Center||A cost center is a unit or activity whose manager is primarily responsible for controlling costs rather than directly generating revenue or earning an investment return.
Cost Driver||A cost driver is a factor associated with changes in the cost of an activity, such as machine hours, production setups, or orders processed.
Cost Object||A cost object is anything for which costs are measured separately, such as a product, customer, department, or project.
Cost-Volume-Profit Analysis|CVP|Cost-volume-profit analysis examines how selling prices, sales volume, variable costs, and fixed costs affect profit. Its conclusions depend on assumptions such as a stable sales mix and relevant operating range.
Credit||A credit is an entry on the right side of an account. It generally increases liabilities, equity, and revenue while decreasing assets and expenses, subject to contra-account conventions.
Current Asset||A current asset is an asset expected to be realized, sold, or consumed in the normal operating cycle or otherwise meeting short-term classification criteria under the reporting framework.
Current Liability||A current liability is an obligation classified as short term under the reporting framework, for example because it is settled in the normal operating cycle or due within twelve months.
Debit||A debit is an entry on the left side of an account. It generally increases assets and expenses while decreasing liabilities, equity, and revenue, subject to contra-account conventions.
Deferred Tax Asset|DTA|A deferred tax asset represents a potential future income tax benefit from items such as deductible temporary differences or unused tax losses. Recognition depends on the relevant accounting requirements and expected recoverability.
Deferred Tax Liability|DTL|A deferred tax liability represents future income taxes associated with taxable temporary differences between accounting carrying amounts and tax bases, subject to the reporting framework's exceptions.
Direct Labor||Direct labor is the cost of employee work that can be specifically and economically traced to a product, service, or other cost object.
Direct Materials||Direct materials are materials whose cost can be specifically and economically traced to a product or other cost object.
Double-Entry Bookkeeping||Double-entry bookkeeping records each transaction with equal total debits and credits across at least two accounts. This keeps the accounting equation in balance.
Expense||An expense is a decrease in economic benefits that reduces equity, apart from distributions to owners. It can arise through consuming assets or incurring liabilities.
External Audit||An external audit is an examination performed by an auditor independent of the organization. In a financial statement audit, the auditor evaluates whether the statements follow the applicable reporting framework in all material respects.
Fair Value||Fair value generally measures the price received to sell an asset or paid to transfer a liability in an orderly transaction between market participants at the measurement date.
First-In, First-Out|FIFO|First-in, first-out is an inventory cost-flow method that assigns the earliest costs to goods sold first. It describes the accounting cost flow and does not require the same physical movement of goods.
Financial Accounting||Financial accounting records transactions and prepares general-purpose financial statements, primarily to inform external users such as investors and lenders.
Financial Statements||Financial statements are structured reports of an entity's financial position, performance, and cash flows, together with related statements and explanatory notes required by its reporting framework.
Finished Goods||Finished goods are completed products held for sale that have passed through the manufacturing process.
Fiscal Year||A fiscal year is an entity's annual accounting period. It may end on a different date from the calendar year and can use a week-based reporting calendar.
Flexible Budget||A flexible budget adjusts budgeted revenue and costs to the actual level of activity. It helps separate the effect of volume changes from other performance differences.
General Journal||A general journal records accounting entries chronologically, typically showing the accounts, debit and credit amounts, date, and explanation for each entry.
General Ledger|GL|A general ledger contains the accounts and balances that summarize an entity's recorded transactions. It is a central source for preparing financial statements.
Going Concern||Going concern is the assumption that an entity will continue operating for the foreseeable future. Significant uncertainty about its ability to do so can affect financial reporting and disclosures.
Historical Cost||Historical cost measures an asset or liability using amounts associated with the original transaction, with subsequent adjustments required by the relevant accounting rules.
Income Tax Expense||Income tax expense is the income tax amount recognized in profit or loss for a period, generally combining current and deferred tax effects. It can differ from cash taxes paid.
Indirect Cost||An indirect cost cannot be conveniently or economically traced to a particular cost object and is commonly allocated using a chosen basis.
Intangible Asset||An intangible asset is an identifiable nonmonetary asset without physical substance, such as certain patents or software. Recognition depends on control, expected benefits, and the applicable accounting rules.
Internal Controls||Internal controls are processes designed to provide reasonable assurance about objectives such as reliable reporting, effective operations, and compliance. They reduce risk but cannot eliminate every error or fraud.
Job Order Costing||Job order costing accumulates costs for a distinct job, contract, or batch, making it useful when outputs differ substantially from one another.
Journal Entry||A journal entry records a transaction or adjustment by identifying the accounts debited and credited, the amounts, and supporting details.
Last-In, First-Out|LIFO|Last-in, first-out is an inventory cost-flow method that assigns the latest costs to goods sold first. It is permitted under US GAAP in qualifying circumstances but is prohibited under IFRS inventory rules.
Manufacturing Overhead||Manufacturing overhead includes production costs other than direct materials and direct labor, such as factory rent, equipment depreciation, and indirect labor.
Matching Principle||The matching principle associates expenses with the related revenue or reporting period when appropriate. It does not permit recognizing an asset or liability that fails the applicable recognition requirements.
Materiality||Materiality concerns whether omitting, misstating, or obscuring information could reasonably influence users' decisions. It depends on both the size and nature of an item in context.
Net Realizable Value|NRV|For inventory, net realizable value is the estimated ordinary selling price less estimated completion costs and costs necessary to make the sale. It helps assess whether inventory needs to be written down.
Normal Balance||An account's normal balance is the debit or credit side on which increases are ordinarily recorded. Contra accounts have the opposite normal balance from the accounts they offset.
Notes Payable||Notes payable are obligations documented by written promises to pay specified amounts under agreed terms, often including interest and a maturity date.
Notes Receivable||Notes receivable are rights to collect amounts under written promises from borrowers or customers, often including interest and a maturity date.
Period Cost||A period cost is charged to expense in the period to which it relates rather than included in manufactured inventory. Selling and administrative costs are common examples.
Periodic Inventory System||A periodic inventory system determines ending inventory and cost of goods sold at intervals, typically using a physical count rather than updating those balances for every sale.
Managerial Accounting||Managerial accounting provides financial and nonfinancial information to people inside an organization for planning, control, and decision-making. Reports can be tailored to the decision rather than an external reporting format.
Perpetual Inventory System||A perpetual inventory system updates inventory records as purchases, sales, and other movements occur. Physical counts are still useful for identifying errors, damage, and shrinkage.
Petty Cash||Petty cash is a small fund maintained for minor routine payments. Receipts and periodic reconciliation help account for how the fund is used.
Posting||Posting transfers transaction information from a journal to the relevant ledger accounts so their balances are updated.
Prepaid Expense||A prepaid expense is an asset arising from payment for a benefit that has not yet been consumed, such as insurance coverage for future months. The cost becomes an expense as the benefit is used.
Process Costing||Process costing accumulates costs by department or production stage and assigns average costs to units, making it useful for large volumes of similar output.
Product Cost||A product cost is included in inventory and becomes an expense when the related goods are sold. For a manufacturer, it generally includes direct materials, direct labor, and manufacturing overhead.
Property, Plant, and Equipment|PP&E|Property, plant, and equipment are tangible assets held for operational use over more than one period, such as buildings, machinery, and vehicles.
Raw Materials||Raw materials are inputs held for use in manufacturing products. Their costs move through production accounts as the materials are used.
Reconciliation||Reconciliation compares two sets of records or a balance with supporting evidence, identifies differences, and resolves or explains them.
Residual Value||Residual value is the estimated amount an entity could obtain from disposing of an asset at the end of its useful life, after estimated disposal costs.
Revenue Recognition||Revenue recognition determines when and how much revenue is recorded. For many customer contracts, revenue is recognized as promised goods or services transfer to the customer, rather than simply when cash arrives.
Reversing Entry||A reversing entry offsets a selected prior-period adjusting entry at the start of the next period to simplify routine recording. Not every adjusting entry should be reversed.
Segregation of Duties||Segregation of duties divides responsibilities such as authorization, custody of assets, and recordkeeping among different people to reduce the risk of errors and fraud.
Source Document||A source document is evidence of a transaction, such as an invoice, receipt, or bank record, that supports an accounting entry.
Standard Costing||Standard costing assigns predetermined costs to inputs or output and compares them with actual costs. The resulting variances help identify differences for investigation.
Statement of Cash Flows||A statement of cash flows explains changes in cash and cash equivalents over a period by grouping cash flows into operating, investing, and financing activities.
Statement of Changes in Equity||A statement of changes in equity reconciles opening and closing equity balances, including profit or loss, owner contributions, distributions, and other recognized changes.
Straight-Line Depreciation||Straight-line depreciation allocates an asset's depreciable amount evenly over its estimated useful life. The depreciable amount is generally cost less estimated residual value.
Subsidiary Ledger||A subsidiary ledger records details supporting a general ledger balance, such as the individual customer balances making up accounts receivable.
T-Account||A T-account is a simplified visual record of an account, with debits on the left and credits on the right, used to analyze transactions and balances.
Temporary Account||A temporary account accumulates activity for a reporting period and is closed at period end. Revenue and expense accounts are typical examples.
Trial Balance||A trial balance lists ledger account balances to check that total debits equal total credits. Equality does not prove that every transaction is correct or complete.
Weighted-Average Cost||Weighted-average cost assigns an average cost to interchangeable inventory items based on total cost and quantity. It may be calculated periodically or updated as a moving average.
Work in Process|WIP|Work in process is inventory that has entered production but is not yet complete. Its cost includes the materials, labor, and overhead assigned to work performed so far.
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
