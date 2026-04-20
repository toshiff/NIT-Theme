export const data = {
    "key_data": {
        "demand": {
            "amount": "₹ 0",
            "unit": "IN LAKHS"
        },
        "collection": {
            "amount": "₹ 0",
            "unit": "IN LAKHS"
        },
        "remaining": {
            "amount": "₹ 0",
            "unit": "IN LAKHS"
        },
        "arrear": {
            "amount": "₹ 0",
            "unit": "IN LAKHS"
        },
        "status": {
            "percentage_change": "0%",
            "comparison": "VS LAST WEEK"
        }
    },
    "total_collection": {
        "total_collection": "₹ 0",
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
                    0, 0, 0, 0
                ]
            }
        ]
    },
    "top_5_performing_ulbs": [

    ],
    "bottom_5_performing_ulbs": [

    ],
    "demand_vs_collection": {
        "demand_for_this_year": 0,
        "demand_vs_collection_label": "Demand VS Collection",
        "labels": ["Jan", "Feb", "March", "April", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"],
        "datasets": [
            {
                "label": "Collection",
                "backgroundColor": "#B1E6F7",
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                'order': 2
            },
            {
                "label": "Collection",
                "backgroundColor": "#B1E6F7",
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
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
            "data": [0, 0],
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
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "borderColor": "rgba(137, 121, 255, 1)",
                "backgroundColor": "rgba(137, 121, 255, 0.2)",
                'tension': 0.4,
                "fill": true
            },
            {
                "label": "Arrear",
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "borderColor": "rgba(255, 146, 138, 1)",
                "backgroundColor": "rgba(255, 146, 138, 0.2)",
                'tension': 0.4,
                "fill": true
            },
            {
                "label": "Total",
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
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
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "backgroundColor": "rgba(67, 97, 238, 0.7)",
                "borderColor": "rgba(67, 97, 238, 1)",
                "borderWidth": 1
            },
            {
                "label": "Missing Mobile Number",
                "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                "backgroundColor": "rgba(255, 99, 132, 0.7)",
                "borderColor": "rgba(255, 99, 132, 1)",
                "borderWidth": 1
            }
        ]
    },
    "service_revenue": {
        "labels": ["Property", "Rental", "D2D", "Vividh Counter", "Trade License", "Water", "Sewerage"],
        "datasets": [{
            "data": [0, 0, 0, 0, 0, 0, 0],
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
