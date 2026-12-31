const examples = {
  "cases": [
    {
      "scenario": "unit-price",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 900,
      "fee_a": 0,
      "days_a": 4,
      "unit_b": 1000,
      "fee_b": 0,
      "days_b": 4,
      "unit_only": "A",
      "expected": "A"
    },
    {
      "scenario": "freight",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 900,
      "fee_a": 2400,
      "days_a": 4,
      "unit_b": 1000,
      "fee_b": 0,
      "days_b": 4,
      "unit_only": "A",
      "expected": "B"
    },
    {
      "scenario": "late",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 900,
      "fee_a": 0,
      "days_a": 8,
      "unit_b": 1000,
      "fee_b": 0,
      "days_b": 4,
      "unit_only": "A",
      "expected": "B"
    },
    {
      "scenario": "both-late",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 900,
      "fee_a": 0,
      "days_a": 10,
      "unit_b": 1000,
      "fee_b": 0,
      "days_b": 9,
      "unit_only": "A",
      "expected": "NONE"
    },
    {
      "scenario": "equal-total",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 900,
      "fee_a": 1000,
      "days_a": 4,
      "unit_b": 1000,
      "fee_b": 0,
      "days_b": 7,
      "unit_only": "A",
      "expected": "TIE"
    },
    {
      "scenario": "late-cheaper-B",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 1100,
      "fee_a": 400,
      "days_a": 6,
      "unit_b": 900,
      "fee_b": 0,
      "days_b": 9,
      "unit_only": "B",
      "expected": "A"
    },
    {
      "scenario": "deadline-inclusive",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 1100,
      "fee_a": 0,
      "days_a": 7,
      "unit_b": 900,
      "fee_b": 0,
      "days_b": 7,
      "unit_only": "B",
      "expected": "B"
    },
    {
      "scenario": "same-price",
      "quantity": 10,
      "deadline": 7,
      "unit_a": 1000,
      "fee_a": 0,
      "days_a": 5,
      "unit_b": 1000,
      "fee_b": 200,
      "days_b": 4,
      "unit_only": "TIE",
      "expected": "A"
    }
  ],
  "markets": [
    [
      "US",
      "United States",
      "USD",
      "Supplier selection",
      "supplier-quote-evaluation",
      842
    ],
    [
      "GB",
      "United Kingdom",
      "GBP",
      "Invoice reconciliation",
      "invoice-matching-evaluation",
      826
    ],
    [
      "AU",
      "Australia",
      "AUD",
      "Maintenance supplies",
      "industrial-part-pairs",
      36
    ],
    [
      "CA",
      "Canada",
      "CAD",
      "Purchase order checks",
      "purchase-order-lines",
      124
    ],
    [
      "DE",
      "Germany",
      "EUR",
      "Component sourcing",
      "industrial-part-pairs",
      276
    ],
    [
      "SG",
      "Singapore",
      "SGD",
      "Regional sourcing",
      "supplier-quote-evaluation",
      702
    ],
    [
      "AE",
      "United Arab Emirates",
      "AED",
      "Trade and logistics",
      "supplier-quote-evaluation",
      784
    ]
  ]
};
