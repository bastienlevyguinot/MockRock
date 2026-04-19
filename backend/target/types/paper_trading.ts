/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/paper_trading.json`.
 */
export type PaperTrading = {
  "address": "tjuY7hARefviBYGttt622vsFd68YQtUfP1itoJatZKJ",
  "metadata": {
    "name": "paperTrading",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Paper Trading Platform on Solana with Pyth Integration"
  },
  "instructions": [
    {
      "name": "addExecutor",
      "discriminator": [
        195,
        90,
        42,
        209,
        244,
        246,
        76,
        18
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "executor",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "cancelLimitOrder",
      "docs": [
        "Cancel a pending limit order. Returns locked margin to available balance."
      ],
      "discriminator": [
        132,
        156,
        132,
        31,
        67,
        40,
        232,
        97
      ],
      "accounts": [
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              },
              {
                "kind": "account",
                "path": "position.position_id",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "user",
          "signer": true
        },
        {
          "name": "sessionToken",
          "optional": true
        }
      ],
      "args": []
    },
    {
      "name": "closePosition",
      "docs": [
        "Manually close an active position at the current market price."
      ],
      "discriminator": [
        123,
        134,
        81,
        0,
        49,
        68,
        98,
        98
      ],
      "accounts": [
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              },
              {
                "kind": "account",
                "path": "position.position_id",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "user",
          "signer": true
        },
        {
          "name": "sessionToken",
          "optional": true
        }
      ],
      "args": [
        {
          "name": "currentPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "executeTpSl",
      "discriminator": [
        247,
        2,
        249,
        51,
        134,
        214,
        125,
        155
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              },
              {
                "kind": "account",
                "path": "position.position_id",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "executor",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "currentPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "fillLimitOrder",
      "discriminator": [
        83,
        74,
        211,
        114,
        227,
        230,
        105,
        177
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              },
              {
                "kind": "account",
                "path": "position.position_id",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "executor",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "currentPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initializeConfig",
      "discriminator": [
        208,
        127,
        21,
        1,
        194,
        190,
        196,
        70
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "treasury",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "initializeUserAccount",
      "docs": [
        "Create the user's unified paper-trading account.",
        "Pays a small real SOL entry fee to the treasury, receives 100k virtual USDT.",
        "NOTE: intentionally NOT session-protected — paying real SOL requires the real wallet."
      ],
      "discriminator": [
        131,
        248,
        61,
        211,
        152,
        205,
        122,
        238
      ],
      "accounts": [
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "treasury",
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "entryFee",
          "type": "u64"
        }
      ]
    },
    {
      "name": "liquidatePosition",
      "discriminator": [
        187,
        74,
        229,
        149,
        102,
        81,
        221,
        68
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              },
              {
                "kind": "account",
                "path": "position.position_id",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "position.owner",
                "account": "position"
              }
            ]
          }
        },
        {
          "name": "executor",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "currentPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "openLimitOrder",
      "docs": [
        "Place a limit order. Margin is locked immediately."
      ],
      "discriminator": [
        157,
        32,
        218,
        183,
        71,
        29,
        18,
        147
      ],
      "accounts": [
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              },
              {
                "kind": "account",
                "path": "user_account.total_positions",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "sessionToken",
          "optional": true
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "pairIndex",
          "type": "u8"
        },
        {
          "name": "tradeMode",
          "type": {
            "defined": {
              "name": "tradeMode"
            }
          }
        },
        {
          "name": "direction",
          "type": {
            "defined": {
              "name": "direction"
            }
          }
        },
        {
          "name": "marginUsd",
          "type": "u64"
        },
        {
          "name": "leverage",
          "type": "u8"
        },
        {
          "name": "limitPrice",
          "type": "u64"
        },
        {
          "name": "takeProfitPrice",
          "type": "u64"
        },
        {
          "name": "stopLossPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "openMarketPosition",
      "docs": [
        "Open a market position (fills immediately at `entry_price`).",
        "Session key: user approves once per session, trades execute without popups."
      ],
      "discriminator": [
        0,
        35,
        231,
        15,
        160,
        236,
        149,
        130
      ],
      "accounts": [
        {
          "name": "userAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user_account.owner",
                "account": "userAccount"
              },
              {
                "kind": "account",
                "path": "user_account.total_positions",
                "account": "userAccount"
              }
            ]
          }
        },
        {
          "name": "sessionToken",
          "optional": true
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "pairIndex",
          "type": "u8"
        },
        {
          "name": "tradeMode",
          "type": {
            "defined": {
              "name": "tradeMode"
            }
          }
        },
        {
          "name": "direction",
          "type": {
            "defined": {
              "name": "direction"
            }
          }
        },
        {
          "name": "marginUsd",
          "type": "u64"
        },
        {
          "name": "leverage",
          "type": "u8"
        },
        {
          "name": "takeProfitPrice",
          "type": "u64"
        },
        {
          "name": "stopLossPrice",
          "type": "u64"
        },
        {
          "name": "entryPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "removeExecutor",
      "discriminator": [
        220,
        155,
        16,
        109,
        21,
        139,
        129,
        190
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true,
          "relations": [
            "config"
          ]
        }
      ],
      "args": [
        {
          "name": "executor",
          "type": "pubkey"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "position",
      "discriminator": [
        170,
        188,
        143,
        228,
        122,
        64,
        247,
        208
      ]
    },
    {
      "name": "programConfig",
      "discriminator": [
        196,
        210,
        90,
        231,
        144,
        149,
        140,
        63
      ]
    },
    {
      "name": "sessionToken",
      "discriminator": [
        233,
        4,
        115,
        14,
        46,
        21,
        1,
        15
      ]
    },
    {
      "name": "userAccount",
      "discriminator": [
        211,
        33,
        136,
        16,
        186,
        110,
        242,
        127
      ]
    }
  ],
  "events": [
    {
      "name": "accountInitialized",
      "discriminator": [
        82,
        63,
        202,
        253,
        82,
        125,
        73,
        11
      ]
    },
    {
      "name": "configInitialized",
      "discriminator": [
        181,
        49,
        200,
        156,
        19,
        167,
        178,
        91
      ]
    },
    {
      "name": "executorAdded",
      "discriminator": [
        41,
        10,
        249,
        60,
        242,
        196,
        109,
        62
      ]
    },
    {
      "name": "executorRemoved",
      "discriminator": [
        13,
        84,
        95,
        215,
        219,
        121,
        202,
        82
      ]
    },
    {
      "name": "limitOrderFilled",
      "discriminator": [
        47,
        24,
        246,
        214,
        176,
        226,
        158,
        0
      ]
    },
    {
      "name": "positionCancelled",
      "discriminator": [
        209,
        176,
        193,
        59,
        248,
        28,
        12,
        180
      ]
    },
    {
      "name": "positionClosed",
      "discriminator": [
        157,
        163,
        227,
        228,
        13,
        97,
        138,
        121
      ]
    },
    {
      "name": "positionOpened",
      "discriminator": [
        237,
        175,
        243,
        230,
        147,
        117,
        101,
        121
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "entryFeeTooLow",
      "msg": "Entry fee is too low (minimum 0.1 SOL)"
    },
    {
      "code": 6001,
      "name": "insufficientBalance",
      "msg": "Insufficient available balance"
    },
    {
      "code": 6002,
      "name": "invalidMargin",
      "msg": "Margin must be greater than zero"
    },
    {
      "code": 6003,
      "name": "invalidPrice",
      "msg": "Price must be greater than zero"
    },
    {
      "code": 6004,
      "name": "invalidLimitPrice",
      "msg": "Limit price must be greater than zero"
    },
    {
      "code": 6005,
      "name": "invalidTakeProfitPrice",
      "msg": "Invalid take profit price for this direction"
    },
    {
      "code": 6006,
      "name": "invalidStopLossPrice",
      "msg": "Invalid stop loss price for this direction"
    },
    {
      "code": 6007,
      "name": "invalidLeverage",
      "msg": "Invalid leverage — spot must be 1x; perp valid tiers: 2,3,5,10,15,20,25,50"
    },
    {
      "code": 6008,
      "name": "invalidPairIndex",
      "msg": "Invalid pair index (0-19: SOL,BTC,ETH,AVAX,LINK,BNB,XRP,DOGE,ADA,TRX,DOT,MATIC,LTC,UNI,ATOM,NEAR,APT,SUI,INJ,TAO)"
    },
    {
      "code": 6009,
      "name": "positionNotActive",
      "msg": "Position is not active"
    },
    {
      "code": 6010,
      "name": "positionNotPending",
      "msg": "Position is not in PendingFill status"
    },
    {
      "code": 6011,
      "name": "conditionNotMet",
      "msg": "TP/SL condition not met at current price"
    },
    {
      "code": 6012,
      "name": "fillConditionNotMet",
      "msg": "Fill condition not met at current price"
    },
    {
      "code": 6013,
      "name": "liquidationConditionNotMet",
      "msg": "Liquidation condition not met at current price"
    },
    {
      "code": 6014,
      "name": "notAPerpPosition",
      "msg": "This position is not a perp — cannot liquidate"
    },
    {
      "code": 6015,
      "name": "unauthorized",
      "msg": "Unauthorized access"
    },
    {
      "code": 6016,
      "name": "unauthorizedExecutor",
      "msg": "Executor is not in the authorized whitelist"
    },
    {
      "code": 6017,
      "name": "executorAlreadyExists",
      "msg": "Executor already exists in the whitelist"
    }
  ],
  "types": [
    {
      "name": "accountInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "initialBalance",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "closeReason",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "none"
          },
          {
            "name": "manual"
          },
          {
            "name": "takeProfit"
          },
          {
            "name": "stopLoss"
          },
          {
            "name": "liquidation"
          }
        ]
      }
    },
    {
      "name": "configInitialized",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "treasury",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "direction",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "long"
          },
          {
            "name": "short"
          }
        ]
      }
    },
    {
      "name": "executorAdded",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "executor",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "executorRemoved",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "executor",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "limitOrderFilled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "positionId",
            "type": "u64"
          },
          {
            "name": "pairIndex",
            "type": "u8"
          },
          {
            "name": "fillPrice",
            "type": "u64"
          },
          {
            "name": "liquidationPrice",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "orderType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "market"
          },
          {
            "name": "limit"
          }
        ]
      }
    },
    {
      "name": "position",
      "docs": [
        "A single position — unified for spot and perp, market and limit"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "positionId",
            "type": "u64"
          },
          {
            "name": "pairIndex",
            "docs": [
              "0=SOL,1=BTC,2=ETH,3=AVAX,4=LINK,5=BNB,6=XRP,7=DOGE,8=ADA,9=TRX",
              "10=DOT,11=MATIC,12=LTC,13=UNI,14=ATOM,15=NEAR,16=APT,17=SUI,18=INJ,19=TAO"
            ],
            "type": "u8"
          },
          {
            "name": "tradeMode",
            "type": {
              "defined": {
                "name": "tradeMode"
              }
            }
          },
          {
            "name": "direction",
            "type": {
              "defined": {
                "name": "direction"
              }
            }
          },
          {
            "name": "orderType",
            "type": {
              "defined": {
                "name": "orderType"
              }
            }
          },
          {
            "name": "sizeUsd",
            "docs": [
              "Notional value = margin_usd * leverage (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "marginUsd",
            "docs": [
              "Margin locked from balance (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "leverage",
            "docs": [
              "1 for spot; 2–50 for perp"
            ],
            "type": "u8"
          },
          {
            "name": "entryPrice",
            "docs": [
              "All prices use 6 decimals (e.g. 150_500_000 = $150.50)"
            ],
            "type": "u64"
          },
          {
            "name": "limitPrice",
            "docs": [
              "Target fill price for limit orders (0 for market orders)"
            ],
            "type": "u64"
          },
          {
            "name": "takeProfitPrice",
            "docs": [
              "0 = not set"
            ],
            "type": "u64"
          },
          {
            "name": "stopLossPrice",
            "docs": [
              "0 = not set"
            ],
            "type": "u64"
          },
          {
            "name": "liquidationPrice",
            "docs": [
              "0 for spot positions"
            ],
            "type": "u64"
          },
          {
            "name": "status",
            "type": {
              "defined": {
                "name": "positionStatus"
              }
            }
          },
          {
            "name": "openedAt",
            "type": "i64"
          },
          {
            "name": "filledAt",
            "docs": [
              "0 until filled (relevant for limit orders)"
            ],
            "type": "i64"
          },
          {
            "name": "closedAt",
            "docs": [
              "0 until closed"
            ],
            "type": "i64"
          },
          {
            "name": "closePrice",
            "type": "u64"
          },
          {
            "name": "realizedPnl",
            "docs": [
              "Signed realized PnL in USDT (6 decimals) — set on close"
            ],
            "type": "i64"
          },
          {
            "name": "closeReason",
            "type": {
              "defined": {
                "name": "closeReason"
              }
            }
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "positionCancelled",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "positionId",
            "type": "u64"
          },
          {
            "name": "pairIndex",
            "type": "u8"
          },
          {
            "name": "marginReturned",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "positionClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "positionId",
            "type": "u64"
          },
          {
            "name": "pairIndex",
            "type": "u8"
          },
          {
            "name": "tradeMode",
            "type": {
              "defined": {
                "name": "tradeMode"
              }
            }
          },
          {
            "name": "direction",
            "type": {
              "defined": {
                "name": "direction"
              }
            }
          },
          {
            "name": "sizeUsd",
            "type": "u64"
          },
          {
            "name": "marginUsd",
            "type": "u64"
          },
          {
            "name": "entryPrice",
            "type": "u64"
          },
          {
            "name": "closePrice",
            "type": "u64"
          },
          {
            "name": "realizedPnl",
            "type": "i64"
          },
          {
            "name": "closeReason",
            "type": {
              "defined": {
                "name": "closeReason"
              }
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "positionOpened",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "positionId",
            "type": "u64"
          },
          {
            "name": "pairIndex",
            "type": "u8"
          },
          {
            "name": "tradeMode",
            "type": {
              "defined": {
                "name": "tradeMode"
              }
            }
          },
          {
            "name": "direction",
            "type": {
              "defined": {
                "name": "direction"
              }
            }
          },
          {
            "name": "orderType",
            "type": {
              "defined": {
                "name": "orderType"
              }
            }
          },
          {
            "name": "sizeUsd",
            "type": "u64"
          },
          {
            "name": "marginUsd",
            "type": "u64"
          },
          {
            "name": "leverage",
            "type": "u8"
          },
          {
            "name": "entryPrice",
            "type": "u64"
          },
          {
            "name": "limitPrice",
            "type": "u64"
          },
          {
            "name": "takeProfitPrice",
            "type": "u64"
          },
          {
            "name": "stopLossPrice",
            "type": "u64"
          },
          {
            "name": "liquidationPrice",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "positionStatus",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "pendingFill"
          },
          {
            "name": "active"
          },
          {
            "name": "closed"
          },
          {
            "name": "liquidated"
          },
          {
            "name": "cancelled"
          }
        ]
      }
    },
    {
      "name": "programConfig",
      "docs": [
        "Global program configuration"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "treasury",
            "type": "pubkey"
          },
          {
            "name": "authorizedExecutors",
            "type": {
              "vec": "pubkey"
            }
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "sessionToken",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "targetProgram",
            "type": "pubkey"
          },
          {
            "name": "sessionSigner",
            "type": "pubkey"
          },
          {
            "name": "validUntil",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "tradeMode",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "spot"
          },
          {
            "name": "perp"
          }
        ]
      }
    },
    {
      "name": "userAccount",
      "docs": [
        "One unified account per user — single USDT balance covering all pairs"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "usdtBalance",
            "docs": [
              "Total USDT balance including locked margin (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "lockedMarginUsd",
            "docs": [
              "Margin currently locked in active/pending positions (6 decimals)"
            ],
            "type": "u64"
          },
          {
            "name": "totalPositions",
            "docs": [
              "Monotonically increasing counter — used as PDA seed for positions"
            ],
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    }
  ]
};
