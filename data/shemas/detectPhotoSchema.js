export default {
    "type": "object",
    "required": ["code", "detectionTime", "elapsedTime", "msg", "results", "metadata"],
    "properties": {
        "code": { "type": "number" },
        "detectionTime": { "type": "number" },
        "elapsedTime": { "type": "number" },
        "msg": { "type": "string" },
        "results": {
            "type": "object",
            "required": ["detections", "detectorType", "landmarksType", "scenario"],
            "properties": {
                "detections": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "required": [
                            "attributes",
                            "crop",
                            "landmarks",
                            "quality",
                            "roi",
                            "rotationAngle"
                        ],
                        "properties": {
                            "attributes": { "type": "object" },
                            "crop": { "type": "string" },
                            "landmarks": {
                                "type": "array",
                                "items": {
                                    "type": "array",
                                    "items": { "type": "number" },
                                    "minItems": 2,
                                    "maxItems": 2
                                }
                            },
                            "quality": {
                                "type": "object",
                                "required": ["details", "detailsGroups", "elapsedTime", "nonCompliant", "score"],
                                "properties": {
                                    "details": {
                                        "type": "array",
                                        "items": {
                                            "type": "object",
                                            "required": ["groupId", "name", "range", "status", "value"],
                                            "properties": {
                                                "groupId": { "type": "number" },
                                                "name": { "type": "string" },
                                                "range": {
                                                    "type": "array",
                                                    "items": { "type": "number" },
                                                    "minItems": 2,
                                                    "maxItems": 2
                                                },
                                                "status": { "type": "number" },
                                                "value": { "type": "number" }
                                            }
                                        }
                                    },
                                    "detailsGroups": {
                                        "type": "array",
                                        "items": {
                                            "type": "object",
                                            "required": [
                                                "compliantCount",
                                                "groupId",
                                                "name",
                                                "totalCount"
                                            ],
                                            "properties": {
                                                "compliantCount": { "type": "number" },
                                                "groupId": { "type": "number" },
                                                "name": { "type": "string" },
                                                "totalCount": { "type": "number" }
                                            }
                                        }
                                    },
                                    "elapsedTime": { "type": "number" },
                                    "nonCompliant": { "type": "array", "items": {} },
                                    "score": { "type": "number" }
                                }
                            },
                            "roi": {
                                "type": "array",
                                "items": { "type": "number" },
                                "minItems": 4,
                                "maxItems": 4
                            },
                            "rotationAngle": { "type": "number" }
                        }
                    }
                },
                "detectorType": { "type": "number" },
                "landmarksType": { "type": "number" },
                "scenario": { "type": "string" }
            }
        },
        "metadata": {
            "type": "object",
            "properties": {
                "serverTime": { "type": "string" },
                "ctx": {
                    "type": "object",
                    "properties": {
                        "userIp": { "type": "string" }
                    },
                    "required": ["userIp"]
                }
            },
            "required": ["serverTime", "ctx"]
        }
    }
}
