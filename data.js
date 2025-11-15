var APP_DATA = {
  "scenes": [
    {
      "id": "0-a01",
      "name": "a01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.3841591185318904,
          "pitch": 0.3081922628216347,
          "rotation": 6.283185307179586,
          "target": "1-b01"
        },
        {
          "yaw": 0.9729914815857938,
          "pitch": 0.3576011980524392,
          "rotation": 0,
          "target": "2-c01"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.656118617900156,
          "pitch": 0.22108621117360272,
          "title": "Title",
          "text": "Text"
        }
      ]
    },
    {
      "id": "1-b01",
      "name": "b01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1520,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.401134616314371,
          "pitch": 0.3513510205840582,
          "rotation": 0,
          "target": "0-a01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-c01",
      "name": "c01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1488,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3250606295352636,
          "pitch": 0.07260387195691642,
          "rotation": 0,
          "target": "0-a01"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
