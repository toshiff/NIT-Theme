export const data = {
    "key_data": {
        "demand": {
            "amount": "₹ 38,037.68",
            "unit": "IN LAKHS"
        },
        "collection": {
            "amount": "₹ 4,773.3",
            "unit": "IN LAKHS"
        },
        "remaining": {
            "amount": "₹ 33,264.38",
            "unit": "IN LAKHS"
        },
        "arrear": {
            "amount": "₹ 101467287.46",
            "unit": "IN LAKHS"
        },
        "status": {
            "percentage_change": "86.09%",
            "comparison": "VS LAST WEEK"
        }
    },
    "total_collection": {
        "total_collection": "₹ 4,773.3",
        "total_collection_label": "Total Collection",
        "labels": [
            "Cash",
            "Cheque",
            "UPI",
            "POS"
        ],
        "datasets": [
            {
                "backgroundColor": [
                    "#83D79E",
                    "#A18CDF",
                    "#3DB3DA",
                    "#FC9CD7"
                ],
                "data": [
                    3381.68,
                    814.95,
                    452.66,
                    124.01
                ]
            }
        ]
    },
    "top_5_performing_ulbs": [
        {
            "ulb": "Satna Nagar Nigam",
            "cash": "360.31",
            "cheque": "196.51",
            "pos": "0.71",
            "upi": "98.85",
            "total": "656.38",
            "percentage": "22.89%"
        },
        {
            "ulb": "Dewas Nagar Nigam",
            "cash": "372.22",
            "cheque": "134.15",
            "pos": "57.57",
            "upi": "41.52",
            "total": "605.46",
            "percentage": "21.11%"
        },
        {
            "ulb": "Sagar Nagar Nigam",
            "cash": "453.81",
            "cheque": "33.56",
            "pos": "0",
            "upi": "101.16",
            "total": "588.53",
            "percentage": "20.52%"
        },
        {
            "ulb": "Katni Nagar Nigam",
            "cash": "348.90",
            "cheque": "136.74",
            "pos": "0",
            "upi": "35.26",
            "total": "520.90",
            "percentage": "18.16%"
        },
        {
            "ulb": "Khandwa Nagar Nigam",
            "cash": "392.22",
            "cheque": "68.10",
            "pos": "0",
            "upi": "36.31",
            "total": "496.63",
            "percentage": "17.32%"
        }
    ],
    "bottom_5_performing_ulbs": [
        {
            "ulb": "Mau Nagar Parishad",
            "cash": "0.001195",
            "cheque": "0",
            "pos": "0",
            "upi": "0",
            "total": "0.0012",
            "percentage": "10.83%"
        },
        {
            "ulb": "Baroda Nagar Parishad",
            "cash": "0.0012",
            "cheque": "0",
            "pos": "0",
            "upi": "0",
            "total": "0.0012",
            "percentage": "10.87%"
        },
        {
            "ulb": "Raun Nagar Parishad",
            "cash": "0.0024",
            "cheque": "0",
            "pos": "0",
            "upi": "0",
            "total": "0.0024",
            "percentage": "21.75%"
        },
        {
            "ulb": "Sewda Nagar Parishad",
            "cash": "0.0025",
            "cheque": "0",
            "pos": "0",
            "upi": "0",
            "total": "0.0025",
            "percentage": "22.84%"
        },
        {
            "ulb": "Kumbraj Nagar Parishad",
            "cash": "0.0037",
            "cheque": "0",
            "pos": "0",
            "upi": "0",
            "total": "0.0037",
            "percentage": "33.71%"
        }
    ],
    "demand_vs_collection": {
        "demand_for_this_year": 38037.68, // new change
        "demand_vs_collection_label": "Demand VS Collection",
        "labels": ["Jan", "Feb", "March", "April", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"],
        "datasets": [
            {
                "label": "Collection", // this is for bar
                "backgroundColor": "#B1E6F7",
                "data": [16.32, 189.73, 2524.18, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                'order': 2
            },
            {
                "label": "Collection", // this is for line on top of bars
                "backgroundColor": "#B1E6F7",
                "data": [16.32, 189.73, 2524.18, null, null, null, null, null, null, null, null, null],
                'type': "line",
                'borderColor': "#4E8293",
                'borderDash': [6, 4],
                'borderWidth': 2,
                'fill': true,
                'tension': 0.3,
                'order': 1,
                'pointBackgroundColor': "#4E8293",
                'pointBorderColor': "#4E8293",
                'pointRadius': 3,
                'pointHoverRadius': 6,
                'pointStyle': "circle",
            },

        ]
    },
    "year_or_year_trend": {
        "labels": ["2025", "2024"],
        "datasets": [{
            "label": "Trend Collection In Lakhs",
            "data": [4773.3, 17.49],
            "backgroundColor": ["#4C9BE8", "#4C9BE8"],
            "borderWidth": 1,
            "barThickness": 10,
            "borderRadius": 5
        }]
    },
    "collection_trend": {
        "labels": ["Jan", "Feb", "March", "April", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"],
        "datasets": [
            {
                "label": "Current",
                "data": [16.32, 189.73, 2524.18, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "borderColor": "rgba(137, 121, 255, 1)",
                "backgroundColor": "rgba(137, 121, 255, 0.2)",
                'tension': 0.4,
                "fill": true
            },
            {
                "label": "Arrear",
                "data": [24.88, 93.47, 1924.71, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "borderColor": "rgba(255, 146, 138, 1)",
                "backgroundColor": "rgba(255, 146, 138, 0.2)",
                'tension': 0.4,
                "fill": true
            },
            {
                "label": "Total",
                "data": [41.2, 283.2, 4448.89, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "borderColor": "rgba(41, 173, 52, 1)",
                "backgroundColor": "rgba(41, 173, 52, 0.2)",
                'tension': 0.4,
                "fill": true
            }
        ]
    },
    "analysis_of_properties_without_mobile_and_address": {
        "labels": ["Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Rewa", "Satna", "Shahdol", "Chhindwara", "Ratlam", "Dewas"],
        "datasets": [
            {
                "label": "Missing Address",
                "data": [69, 17, 32, 20, 41, 11, 57, 15, 57, 52, 92, 42],
                "backgroundColor": "rgba(67, 97, 238, 0.7)",
                "borderColor": "rgba(67, 97, 238, 1)",
                "borderWidth": 1
            },
            {
                "label": "Missing Mobile Number",
                "data": [42, 50, 35, 82, 15, 15, 53, 36, 94, 94, 54, 15],
                "backgroundColor": "rgba(255, 99, 132, 0.7)",
                "borderColor": "rgba(255, 99, 132, 1)",
                "borderWidth": 1
            }
        ]
    },
    "service_revenue": {
        "labels": ["Property", "Rental", "D2D", "Vividh Counter", "Trade License", "Water", "Sewerage"],
        "datasets": [{
            "data": [104872.81, 332214.97, 341111.97, 412124.90, 612323.89, 12233274.70, 1212181.75],
            "backgroundColor": [
                "#FF8A80",
                "#2979FF",
                "#9575CD",
                "#26C6DA",
                "#FFA726",
                "#3F51B5",
                "#66BB6A"
            ],
            "borderWidth": 0
        }]
    }
}
