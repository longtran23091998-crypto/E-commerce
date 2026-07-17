# AI Prompt Log - TechMart Calculation Refactoring

## Context
Refactoring an anemic order calculation model into a rich domain model where `Order` owns its state and encapsulates its internal tax and subtotal computation.

## Prompt 1: Array Manipulation Concept
- **User Input:** Proposing the ES6 `reduce` structure `const total = items.reduce(...)` with an initial value of 0.
- **AI Guidance:** Confirmed correctness of the `reduce` implementation and highlighted the importance of the `0` fallback. Introduced Japanese IT terminology: 小計 (Subtotal), 税金 (Tax), 合計 (Final Total), 畳み込み処理 (Reduce process).

## Prompt 2: Defensive Constraints & Method Breakdown
- **User Action:** Assembling the methods inside `Order` while utilizing `this.getSubtotal()` and `this.getTaxAmount()` internally.
- **AI Guidance:** Provided defensive input validation for `addItem`, structured the mock viva defense answers, and created the test verification matrix.

## Key Takeaway
Keeping calculation logic inside the object ensures that whenever the internal array changes, the calculated output remains consistently synchronized.