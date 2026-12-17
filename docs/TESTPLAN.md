# COBOL Accounting System Test Plan

This plan covers the menu, balance, credit, debit, insufficient-funds, and
exit behavior of the current COBOL implementation.

| Test Case ID | Test Case Description | Pre-conditions | Test Steps | Expected Result | Actual Result | Status (Pass/Fail) | Comments |
|---|---|---|---|---|---|---|---|
| TC-001 | Initial balance is $1000.00 | Application started | 1. Choose `1` to view balance | Balance displays `1000.00` | | | |
| TC-002 | Credit adds to balance | Starting balance is $1000.00 | 1. Choose `2`<br>2. Enter `250.50`<br>3. Choose `1` | New balance is `1250.50` | | | |
| TC-003 | Debit subtracts when funds are sufficient | Starting balance is $1000.00 | 1. Choose `3`<br>2. Enter `400.25`<br>3. Choose `1` | New balance is `599.75` | | | |
| TC-004 | Debit at full balance produces zero | Starting balance is $1000.00 | 1. Choose `3`<br>2. Enter `1000.00` | New balance is `0.00` | | | |
| TC-005 | Insufficient debit is rejected | Starting balance is $1000.00 | 1. Choose `3`<br>2. Enter `1000.01` | Insufficient-funds message; balance remains `1000.00` | | | |
| TC-006 | Credit does not overwrite existing balance | Existing balance is $400.00 | 1. Choose `2`<br>2. Enter `125.50` | New balance is `525.50` | | | |
| TC-007 | Invalid menu choice is rejected | Application started | 1. Enter `5` | Invalid-choice message; balance unchanged | | | |
| TC-008 | Menu choice 4 exits | Application started | 1. Enter `4` | Goodbye message and process exits | | | |
| TC-009 | Invalid nonnumeric menu input is rejected | Application started | 1. Enter `abc` | Invalid-choice message; balance unchanged | | | |
| TC-010 | Negative credit amount is rejected | Starting balance is $1000.00 | 1. Choose `2`<br>2. Enter `-25.00` | Invalid amount message; balance remains `1000.00` | | | |
| TC-011 | Negative debit amount is rejected | Starting balance is $1000.00 | 1. Choose `3`<br>2. Enter `-25.00` | Invalid amount message; balance remains `1000.00` | | | |
| TC-012 | Balance preserves cents through repeated operations | Starting balance is $1000.00 | 1. Credit `10.10`<br>2. Debit `0.15` | Balance is `1009.95` | | | |
