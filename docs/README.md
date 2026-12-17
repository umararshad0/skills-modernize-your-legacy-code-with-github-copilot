# School Accounting System

## Overview

The legacy application manages a single in-memory student account balance.
It starts with a balance of `1000.00` and provides a menu for viewing,
crediting, and debiting the account.

The documentation covers the three COBOL programs, the account operations,
and the business rules that the Node.js replacement must preserve.

## COBOL files

### `main.cob`

`main.cob` is the user-interface entry point. It displays the account menu,
accepts choices `1` through `4`, routes operations to `operations.cob`, rejects
invalid choices, and exits after choice `4`.

### `operations.cob`

`operations.cob` implements the account operations:

- `TOTAL ` reads and displays the current balance.
- `CREDIT` accepts an amount, adds it to the balance, and writes the new
  balance.
- `DEBIT ` accepts an amount, subtracts it only when sufficient funds exist,
  and writes the new balance.
- A debit larger than the current balance leaves the balance unchanged and
  produces an insufficient-funds message.

### `data.cob`

`data.cob` stores the account balance and provides `READ` and `WRITE`
operations. It initializes the balance to `1000.00`, and all other files use
these operations rather than modifying the stored balance directly.

## Business rules

- The starting account balance is `1000.00`.
- Balances and amounts use two decimal places.
- Credits add to the stored balance.
- Debits require `amount <= balance`.
- Viewing the balance does not change it.
- Invalid menu choices do not change the balance.
- Choice `4` ends the program.

## Data flow

```mermaid
sequenceDiagram
    actor User
    participant Main as main.cob
    participant Operations as operations.cob
    participant Data as data.cob

    User->>Main: Choose menu option
    alt View balance
        Main->>Operations: TOTAL
        Operations->>Data: READ
        Data-->>Operations: 1000.00
        Operations-->>User: Current balance
    else Credit account
        Main->>Operations: CREDIT
        Operations->>User: Enter credit amount
        User-->>Operations: Amount
        Operations->>Data: READ
        Operations->>Operations: Add amount
        Operations->>Data: WRITE
        Data-->>Operations: Confirmed balance
        Operations-->>User: Amount credited
    else Debit account
        Main->>Operations: DEBIT
        Operations->>User: Enter debit amount
        User-->>Operations: Amount
        Operations->>Data: READ
        alt Sufficient funds
            Operations->>Operations: Subtract amount
            Operations->>Data: WRITE
            Operations-->>User: Amount debited
        else Insufficient funds
            Operations-->>User: Insufficient funds
        end
    else Exit
        Main-->>User: Exiting the program. Goodbye!
    else Invalid choice
        Main-->>User: Invalid choice, please select 1-4.
    end
```
