const productLines = {
  storage: ['玻璃光存储', 'Glass optical storage'],
  inspection: ['玻璃检测', 'Glass inspection'],
  processing: ['玻璃加工', 'Glass processing'],
};

const products = {
  "gdss-system": {
    "line": "storage",
    "page": 4,
    "name": [
      "GDSS-20M 玻璃光盘存储系统",
      "GDSS-20M glass disc storage system"
    ],
    "summary": [
      "一台机柜集成刻写、自动换盘与回读单元，可接入备份与归档流程。",
      "A single cabinet integrates writing, automated disc handling and read-back for backup and archiving workflows."
    ],
    "principles": [
      [
        "写入单元将数据编码为玻璃内部的体素。盘库按索引取放盘片，读取单元回读并校验文件。",
        "The writer encodes data into glass voxels. The library retrieves indexed discs and the reader verifies the recorded files."
      ]
    ],
    "specs": [
      [
        [
          "单库理论容量",
          "Theoretical capacity per library"
        ],
        [
          "200 PB",
          "200 PB"
        ]
      ],
      [
        [
          "单盘容量",
          "Capacity per disc"
        ],
        [
          "TB 级，理论最高 360 TB",
          "TB class, theoretical maximum 360 TB"
        ]
      ],
      [
        [
          "配套盘片（直径 × 厚度）",
          "Disc diameter × thickness"
        ],
        [
          "150 mm × 2 mm",
          "150 mm × 2 mm"
        ]
      ],
      [
        [
          "读写线速度",
          "Read/write linear speed"
        ],
        [
          "70 m/s",
          "70 m/s"
        ]
      ],
      [
        [
          "读出准确率",
          "Readout accuracy"
        ],
        [
          "99.96%",
          "99.96%"
        ]
      ],
      [
        [
          "常温数据寿命（手册标称值）",
          "Data retention at room temperature (handbook rating)"
        ],
        [
          "10 万年以上",
          "100,000 years or more"
        ]
      ],
      [
        [
          "内置刻录机 / 读取光驱",
          "Integrated writer / reader"
        ],
        [
          "GDSS-20M-W01 / GDSS-20M-R01",
          "GDSS-20M-W01 / GDSS-20M-R01"
        ]
      ]
    ],
    "applications": [
      [
        [
          "数据中心冷数据",
          "Cold data in data centers"
        ],
        [
          "将低频访问的文件移入长期归档层。",
          "Move infrequently accessed files into a long-term archive."
        ]
      ],
      [
        [
          "档案馆与图书馆",
          "Archives and libraries"
        ],
        [
          "一次写入原始档案，供后续调阅。",
          "Record original documents once for later retrieval."
        ]
      ],
      [
        [
          "大科学装置",
          "Large research facilities"
        ],
        [
          "留存实验产生的原始观测数据。",
          "Preserve original observations from research instruments."
        ]
      ]
    ]
  },
  "gdss-writer": {
    "line": "storage",
    "page": 6,
    "name": [
      "GDSS-20M-W01 玻璃光盘刻录机",
      "GDSS-20M-W01 glass disc writer"
    ],
    "summary": [
      "桌面级写入单机，一次装载可完成整盘刻写，适用于就地归档与离线交付。",
      "A desktop unit writes a full disc in one load for on-site archiving and offline delivery."
    ],
    "principles": [
      [
        "飞秒激光聚焦于石英玻璃内部。三个空间坐标确定写入位置，结构取向和双折射延迟共同编码体素。",
        "Femtosecond pulses focus inside fused silica. Three spatial coordinates locate each voxel, while structure orientation and birefringent retardance encode its value."
      ]
    ],
    "specs": [
      [
        [
          "单盘容量",
          "Capacity per disc"
        ],
        [
          "TB 级，理论最高 360 TB",
          "TB class, theoretical maximum 360 TB"
        ]
      ],
      [
        [
          "配套盘片（直径 × 厚度）",
          "Disc diameter × thickness"
        ],
        [
          "150 mm × 2 mm",
          "150 mm × 2 mm"
        ]
      ],
      [
        [
          "读写线速度",
          "Read/write linear speed"
        ],
        [
          "70 m/s",
          "70 m/s"
        ]
      ],
      [
        [
          "常温数据寿命（手册标称值）",
          "Data retention at room temperature (handbook rating)"
        ],
        [
          "10 万年以上",
          "100,000 years or more"
        ]
      ],
      [
        [
          "装载方式",
          "Loading"
        ],
        [
          "一次装载完成整盘刻写",
          "One load for full-disc writing"
        ]
      ]
    ],
    "applications": [
      [
        [
          "现场归档",
          "On-site archiving"
        ],
        [
          "在实验室、产线或机房就地制作归档盘。",
          "Create archive discs in a lab, on the production floor or in an equipment room."
        ]
      ],
      [
        [
          "介质制作与离线交付",
          "Media preparation and offline delivery"
        ],
        [
          "小批量制作光盘，将归档数据交付异地保存。",
          "Prepare small batches of discs and deliver the archived data off-site."
        ]
      ]
    ]
  },
  "gdss-reader": {
    "line": "storage",
    "page": 8,
    "name": [
      "GDSS-20M-R01 玻璃光盘读取光驱",
      "GDSS-20M-R01 glass disc reader"
    ],
    "summary": [
      "独立读取单元，可在异地按索引取回文件，也可集成到存储系统。",
      "A dedicated reader retrieves indexed files off-site or as part of a storage system."
    ],
    "principles": [
      [
        "共聚焦光路逐层扫描玻璃光盘，按索引定位体素。解码软件从光学信号还原数据，并对导出的文件进行校验。",
        "Confocal optics scan the disc layer by layer and locate indexed voxels. The software decodes the optical signals and verifies the exported files."
      ]
    ],
    "specs": [
      [
        [
          "读出准确率",
          "Readout accuracy"
        ],
        [
          "99.96%",
          "99.96%"
        ]
      ],
      [
        [
          "读取线速度",
          "Read linear speed"
        ],
        [
          "70 m/s",
          "70 m/s"
        ]
      ],
      [
        [
          "配套盘片（直径 × 厚度）",
          "Disc diameter × thickness"
        ],
        [
          "150 mm × 2 mm",
          "150 mm × 2 mm"
        ]
      ],
      [
        [
          "单盘容量",
          "Capacity per disc"
        ],
        [
          "TB 级，理论最高 360 TB",
          "TB class, theoretical maximum 360 TB"
        ]
      ],
      [
        [
          "寻址精度",
          "Addressing precision"
        ],
        [
          "亚微米级",
          "Submicron"
        ]
      ]
    ],
    "applications": [
      [
        [
          "归档调阅",
          "Archive retrieval"
        ],
        [
          "从冷数据盘中按索引恢复指定文件。",
          "Recover selected files from a cold-data disc by index."
        ]
      ],
      [
        [
          "迁移与校验",
          "Migration and verification"
        ],
        [
          "批量回读归档盘，核对写入数据的完整性。",
          "Read archived discs in batches and verify the recorded data."
        ]
      ]
    ]
  },
  "glass-disc": {
    "line": "storage",
    "page": 5,
    "name": [
      "玻璃光盘（配套介质）",
      "Glass optical disc (storage medium)"
    ],
    "summary": [
      "GDSS 系列使用的石英玻璃盘片，支持一次写入和离线保存。",
      "The GDSS series uses write-once fused-silica discs for offline storage."
    ],
    "principles": [
      [
        "飞秒激光聚焦于石英玻璃内部。三个空间坐标确定写入位置，结构取向和双折射延迟共同编码体素。",
        "Femtosecond pulses focus inside fused silica. Three spatial coordinates locate each voxel, while structure orientation and birefringent retardance encode its value."
      ]
    ],
    "specs": [
      [
        [
          "配套盘片（直径 × 厚度）",
          "Disc diameter × thickness"
        ],
        [
          "150 mm × 2 mm",
          "150 mm × 2 mm"
        ]
      ],
      [
        [
          "单盘容量",
          "Capacity per disc"
        ],
        [
          "TB 级，理论最高 360 TB",
          "TB class, theoretical maximum 360 TB"
        ]
      ],
      [
        [
          "常温数据寿命（手册标称值）",
          "Data retention at room temperature (handbook rating)"
        ],
        [
          "10 万年以上",
          "100,000 years or more"
        ]
      ]
    ],
    "applications": [
      [
        [
          "数据中心冷数据",
          "Cold data in data centers"
        ],
        [
          "将低频访问的文件移入长期归档层。",
          "Move infrequently accessed files into a long-term archive."
        ]
      ],
      [
        [
          "档案馆与图书馆",
          "Archives and libraries"
        ],
        [
          "一次写入原始档案，供后续调阅。",
          "Record original documents once for later retrieval."
        ]
      ],
      [
        [
          "大科学装置",
          "Large research facilities"
        ],
        [
          "留存实验产生的原始观测数据。",
          "Preserve original observations from research instruments."
        ]
      ]
    ]
  },
  "lc-green-manual": {
    "line": "inspection",
    "page": 10,
    "name": [
      "液晶绿光双折射显微镜（手动）",
      "Manual green-light birefringence microscope"
    ],
    "summary": [
      "以绿光测量局部应力，适合来料抽检和样品验证。",
      "Green illumination for spot checks of incoming glass and sample validation."
    ],
    "principles": [
      [
        "液晶元件调制偏振光。相机记录不同偏振态下的图像，软件解算双折射光程差并生成应力分布图。",
        "A liquid-crystal element modulates polarization. Images captured at different polarization states yield retardation values and a map of the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.1 nm",
          "0.1 nm"
        ]
      ],
      [
        [
          "光源波长",
          "Illumination wavelength"
        ],
        [
          "532 nm",
          "532 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.1 MPa",
          "±0.1 MPa"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "2 × 2 mm",
          "2 × 2 mm"
        ]
      ],
      [
        [
          "载物台",
          "Sample stage"
        ],
        [
          "手动 XY，行程 50 mm",
          "Manual XY, 50 mm travel"
        ]
      ],
      [
        [
          "调制速度",
          "Modulation rate"
        ],
        [
          "≥100 Hz",
          "≥100 Hz"
        ]
      ]
    ],
    "applications": [
      [
        [
          "TGV 与玻璃基板",
          "Glass vias and substrates"
        ],
        [
          "筛查通孔与盲孔周边的残余应力。",
          "Screen residual stress around through and blind vias."
        ]
      ],
      [
        [
          "显示与封装",
          "Displays and packaging"
        ],
        [
          "检测面板与盖板玻璃的来料应力。",
          "Inspect incoming panel and cover glass for stress."
        ]
      ],
      [
        [
          "特种玻璃研发",
          "Specialty glass R&D"
        ],
        [
          "对比配方或工艺变更前后的应力分布。",
          "Compare stress distributions following formulation or process changes."
        ]
      ]
    ]
  },
  "lc-ir-manual": {
    "line": "inspection",
    "page": 12,
    "name": [
      "液晶红外双折射显微镜（手动）",
      "Manual infrared birefringence microscope"
    ],
    "summary": [
      "使用近红外光检测厚玻璃或镀膜样品的内应力。",
      "Near-infrared illumination for stress measurements on thick or coated glass."
    ],
    "principles": [
      [
        "液晶元件调制偏振光。相机记录不同偏振态下的图像，软件解算双折射光程差并生成应力分布图。",
        "A liquid-crystal element modulates polarization. Images captured at different polarization states yield retardation values and a map of the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.2 nm",
          "0.2 nm"
        ]
      ],
      [
        [
          "光源波长",
          "Illumination wavelength"
        ],
        [
          "1064 nm",
          "1064 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.2 MPa",
          "±0.2 MPa"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "3 × 3 mm",
          "3 × 3 mm"
        ]
      ],
      [
        [
          "载物台",
          "Sample stage"
        ],
        [
          "手动 XY，行程 50 mm",
          "Manual XY, 50 mm travel"
        ]
      ],
      [
        [
          "调制速度",
          "Modulation rate"
        ],
        [
          "≥100 Hz",
          "≥100 Hz"
        ]
      ]
    ],
    "applications": [
      [
        [
          "TGV 与玻璃基板",
          "Glass vias and substrates"
        ],
        [
          "筛查通孔与盲孔周边的残余应力。",
          "Screen residual stress around through and blind vias."
        ]
      ],
      [
        [
          "显示与封装",
          "Displays and packaging"
        ],
        [
          "检测面板与盖板玻璃的来料应力。",
          "Inspect incoming panel and cover glass for stress."
        ]
      ],
      [
        [
          "特种玻璃研发",
          "Specialty glass R&D"
        ],
        [
          "对比配方或工艺变更前后的应力分布。",
          "Compare stress distributions following formulation or process changes."
        ]
      ]
    ]
  },
  "lc-green-motor": {
    "line": "inspection",
    "page": 14,
    "name": [
      "液晶绿光双折射显微镜（电动）",
      "Motorized green-light birefringence microscope"
    ],
    "summary": [
      "通过可编程网格采点，生成整片玻璃的应力分布图。",
      "Programmable grid sampling maps stress across a glass sheet."
    ],
    "principles": [
      [
        "液晶元件调制偏振光。相机记录不同偏振态下的图像，软件解算双折射光程差并生成应力分布图。",
        "A liquid-crystal element modulates polarization. Images captured at different polarization states yield retardation values and a map of the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.1 nm",
          "0.1 nm"
        ]
      ],
      [
        [
          "光源波长",
          "Illumination wavelength"
        ],
        [
          "532 nm",
          "532 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.1 MPa",
          "±0.1 MPa"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "2 × 2 mm",
          "2 × 2 mm"
        ]
      ],
      [
        [
          "载物台",
          "Sample stage"
        ],
        [
          "电动 XY 平移，可编程网格采点",
          "Motorized XY stage with programmable grid sampling"
        ]
      ],
      [
        [
          "扫描行程与定位精度",
          "Scan travel and positioning accuracy"
        ],
        [
          "150 × 150 mm，±1 µm",
          "150 × 150 mm, ±1 µm"
        ]
      ],
      [
        [
          "调制速度",
          "Modulation rate"
        ],
        [
          "≥100 Hz",
          "≥100 Hz"
        ]
      ]
    ],
    "applications": [
      [
        [
          "TGV 与玻璃基板",
          "Glass vias and substrates"
        ],
        [
          "筛查通孔与盲孔周边的残余应力。",
          "Screen residual stress around through and blind vias."
        ]
      ],
      [
        [
          "显示与封装",
          "Displays and packaging"
        ],
        [
          "检测面板与盖板玻璃的来料应力。",
          "Inspect incoming panel and cover glass for stress."
        ]
      ],
      [
        [
          "特种玻璃研发",
          "Specialty glass R&D"
        ],
        [
          "对比配方或工艺变更前后的应力分布。",
          "Compare stress distributions following formulation or process changes."
        ]
      ]
    ]
  },
  "tgv-standard": {
    "line": "inspection",
    "page": 16,
    "name": [
      "TGV 玻璃检测系统（低配版）",
      "Standard TGV glass inspection system"
    ],
    "summary": [
      "手动上下料，测量玻璃通孔几何特征并标记异常孔。",
      "Manual loading for measuring glass vias and flagging defects."
    ],
    "principles": [
      [
        "显微成像记录孔阵列。软件提取孔口边界，测量孔径、锥度和孔位偏差，输出逐孔数据。",
        "Microscopy records the via array. Software extracts the edges and reports diameter, taper and position error for individual vias."
      ]
    ],
    "specs": [
      [
        [
          "最小可测孔径",
          "Minimum measurable diameter"
        ],
        [
          "5 µm",
          "5 µm"
        ]
      ],
      [
        [
          "测量重复性",
          "Measurement repeatability"
        ],
        [
          "±0.5 µm",
          "±0.5 µm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "0.5 µm",
          "0.5 µm"
        ]
      ],
      [
        [
          "检测速度",
          "Inspection speed"
        ],
        [
          "单孔 <0.5 s",
          "<0.5 s per via"
        ]
      ],
      [
        [
          "上下料",
          "Loading"
        ],
        [
          "手动上下料",
          "Manual loading"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃通孔",
          "Through-glass vias"
        ],
        [
          "判定孔径、圆度、锥度与孔口崩边。",
          "Measure diameter, roundness and taper and detect edge chipping."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "测量微孔阵列孔位偏差，支持玻璃转接板出货检验。",
          "Check via-array position and inspect glass interposers before shipment."
        ]
      ]
    ]
  },
  "tgv-advanced": {
    "line": "inspection",
    "page": 18,
    "name": [
      "液晶 TGV 玻璃检测系统（高配版）",
      "Advanced liquid-crystal TGV inspection system"
    ],
    "summary": [
      "手动上下料，测量玻璃通孔几何特征并标记异常孔。",
      "Manual loading for measuring glass vias and flagging defects."
    ],
    "principles": [
      [
        "显微成像记录孔阵列。软件提取孔口边界，测量孔径、锥度和孔位偏差，输出逐孔数据。",
        "Microscopy records the via array. Software extracts the edges and reports diameter, taper and position error for individual vias."
      ]
    ],
    "specs": [
      [
        [
          "最小可测孔径",
          "Minimum measurable diameter"
        ],
        [
          "3 µm",
          "3 µm"
        ]
      ],
      [
        [
          "测量重复性",
          "Measurement repeatability"
        ],
        [
          "±0.2 µm",
          "±0.2 µm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "0.3 µm",
          "0.3 µm"
        ]
      ],
      [
        [
          "检测速度",
          "Inspection speed"
        ],
        [
          "单孔 <0.4 s",
          "<0.4 s per via"
        ]
      ],
      [
        [
          "上下料",
          "Loading"
        ],
        [
          "手动上下料",
          "Manual loading"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃通孔",
          "Through-glass vias"
        ],
        [
          "判定孔径、圆度、锥度与孔口崩边。",
          "Measure diameter, roundness and taper and detect edge chipping."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "测量微孔阵列孔位偏差，支持玻璃转接板出货检验。",
          "Check via-array position and inspect glass interposers before shipment."
        ]
      ]
    ]
  },
  "tgv-throughput": {
    "line": "inspection",
    "page": 20,
    "name": [
      "液晶 TGV 高通量玻璃检测系统",
      "High-throughput liquid-crystal TGV inspection system"
    ],
    "summary": [
      "自动上下料，4 工位并行，测量玻璃通孔几何特征并标记异常孔。",
      "Automatic loading, four parallel stations for measuring glass vias and flagging defects."
    ],
    "principles": [
      [
        "显微成像记录孔阵列。软件提取孔口边界，测量孔径、锥度和孔位偏差，输出逐孔数据。",
        "Microscopy records the via array. Software extracts the edges and reports diameter, taper and position error for individual vias."
      ]
    ],
    "specs": [
      [
        [
          "最小可测孔径",
          "Minimum measurable diameter"
        ],
        [
          "3 µm",
          "3 µm"
        ]
      ],
      [
        [
          "测量重复性",
          "Measurement repeatability"
        ],
        [
          "±0.2 µm",
          "±0.2 µm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "0.3 µm",
          "0.3 µm"
        ]
      ],
      [
        [
          "检测速度",
          "Inspection speed"
        ],
        [
          "约 60 s / 150 mm 整片",
          "Approx. 60 s per 150 mm substrate"
        ]
      ],
      [
        [
          "上下料",
          "Loading"
        ],
        [
          "自动上下料，4 工位并行",
          "Automatic loading, four parallel stations"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃通孔",
          "Through-glass vias"
        ],
        [
          "判定孔径、圆度、锥度与孔口崩边。",
          "Measure diameter, roundness and taper and detect edge chipping."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "测量微孔阵列孔位偏差，支持玻璃转接板出货检验。",
          "Check via-array position and inspect glass interposers before shipment."
        ]
      ]
    ]
  },
  "pe-microscope": {
    "line": "inspection",
    "page": 22,
    "name": [
      "光弹式双折射显微镜（电动）",
      "Motorized photoelastic birefringence microscope"
    ],
    "summary": [
      "电动 XY 扫描，样品直径最大 100 mm。",
      "Motorized XY scanning for samples up to 100 mm in diameter."
    ],
    "principles": [
      [
        "光弹调制器高速改变偏振态，锁相检测提取微弱双折射信号，重建样品应力分布。",
        "A photoelastic modulator varies polarization. Lock-in detection extracts weak birefringence signals to reconstruct the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.01 nm",
          "0.01 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.05 MPa",
          "±0.05 MPa"
        ]
      ],
      [
        [
          "调制频率",
          "Modulation frequency"
        ],
        [
          "2 kHz",
          "2 kHz"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "1 × 1 mm",
          "1 × 1 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "1 µm",
          "1 µm"
        ]
      ],
      [
        [
          "配置",
          "Configuration"
        ],
        [
          "电动 XY 扫描，样品直径最大 100 mm",
          "Motorized XY scanning for samples up to 100 mm in diameter"
        ]
      ]
    ],
    "applications": [
      [
        [
          "光学玻璃与晶体",
          "Optical glass and crystals"
        ],
        [
          "评价残余应力与双折射均匀性。",
          "Evaluate residual stress and birefringence uniformity."
        ]
      ],
      [
        [
          "半导体与封装",
          "Semiconductors and packaging"
        ],
        [
          "测量晶圆及键合界面应力分布。",
          "Map stress in wafers and bonded interfaces."
        ]
      ],
      [
        [
          "计量与建标",
          "Metrology"
        ],
        [
          "比较应力标准件，支持量值传递。",
          "Compare stress references for calibration transfer."
        ]
      ]
    ]
  },
  "pe-system": {
    "line": "inspection",
    "page": 24,
    "name": [
      "光弹式双折射测量系统",
      "Photoelastic birefringence measurement system"
    ],
    "summary": [
      "电动载物台行程 300 mm。",
      "Motorized stage with 300 mm travel."
    ],
    "principles": [
      [
        "光弹调制器高速改变偏振态，锁相检测提取微弱双折射信号，重建样品应力分布。",
        "A photoelastic modulator varies polarization. Lock-in detection extracts weak birefringence signals to reconstruct the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.01 nm",
          "0.01 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.05 MPa",
          "±0.05 MPa"
        ]
      ],
      [
        [
          "调制频率",
          "Modulation frequency"
        ],
        [
          "2 kHz",
          "2 kHz"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "5 × 5 mm",
          "5 × 5 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "2 µm",
          "2 µm"
        ]
      ],
      [
        [
          "配置",
          "Configuration"
        ],
        [
          "电动载物台行程 300 mm",
          "Motorized stage with 300 mm travel"
        ]
      ]
    ],
    "applications": [
      [
        [
          "光学玻璃与晶体",
          "Optical glass and crystals"
        ],
        [
          "评价残余应力与双折射均匀性。",
          "Evaluate residual stress and birefringence uniformity."
        ]
      ],
      [
        [
          "半导体与封装",
          "Semiconductors and packaging"
        ],
        [
          "测量晶圆及键合界面应力分布。",
          "Map stress in wafers and bonded interfaces."
        ]
      ],
      [
        [
          "计量与建标",
          "Metrology"
        ],
        [
          "比较应力标准件，支持量值传递。",
          "Compare stress references for calibration transfer."
        ]
      ]
    ]
  },
  "pe-throughput": {
    "line": "inspection",
    "page": 26,
    "name": [
      "光弹式高通量玻璃检测系统",
      "High-throughput photoelastic glass inspection system"
    ],
    "summary": [
      "自动上下料，300 mm 整片约 45 s。",
      "Automatic loading, approximately 45 s per 300 mm substrate."
    ],
    "principles": [
      [
        "光弹调制器高速改变偏振态，锁相检测提取微弱双折射信号，重建样品应力分布。",
        "A photoelastic modulator varies polarization. Lock-in detection extracts weak birefringence signals to reconstruct the stress distribution."
      ]
    ],
    "specs": [
      [
        [
          "光程差分辨率",
          "Retardation resolution"
        ],
        [
          "0.01 nm",
          "0.01 nm"
        ]
      ],
      [
        [
          "应力测量精度",
          "Stress measurement accuracy"
        ],
        [
          "±0.05 MPa",
          "±0.05 MPa"
        ]
      ],
      [
        [
          "调制频率",
          "Modulation frequency"
        ],
        [
          "2 kHz",
          "2 kHz"
        ]
      ],
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "5 × 5 mm",
          "5 × 5 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "2 µm",
          "2 µm"
        ]
      ],
      [
        [
          "配置",
          "Configuration"
        ],
        [
          "自动上下料，300 mm 整片约 45 s",
          "Automatic loading, approximately 45 s per 300 mm substrate"
        ]
      ]
    ],
    "applications": [
      [
        [
          "光学玻璃与晶体",
          "Optical glass and crystals"
        ],
        [
          "评价残余应力与双折射均匀性。",
          "Evaluate residual stress and birefringence uniformity."
        ]
      ],
      [
        [
          "半导体与封装",
          "Semiconductors and packaging"
        ],
        [
          "测量晶圆及键合界面应力分布。",
          "Map stress in wafers and bonded interfaces."
        ]
      ],
      [
        [
          "计量与建标",
          "Metrology"
        ],
        [
          "比较应力标准件，支持量值传递。",
          "Compare stress references for calibration transfer."
        ]
      ]
    ]
  },
  "holo-microscope": {
    "line": "inspection",
    "page": 28,
    "name": [
      "全息成像显微系统",
      "Holographic imaging microscope"
    ],
    "summary": [
      "定量记录小视场内的相位与三维形貌。",
      "Quantifies phase and 3D profiles in a microscopic field."
    ],
    "principles": [
      [
        "记录物光与参考光的干涉图，通过数值重建恢复相位并计算三维形貌。",
        "A reference beam interferes with light from the sample. Numerical reconstruction recovers phase and yields a 3D surface profile."
      ]
    ],
    "specs": [
      [
        [
          "视场",
          "Field of view"
        ],
        [
          "2 × 2 mm",
          "2 × 2 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "1 µm",
          "1 µm"
        ]
      ],
      [
        [
          "形貌测量重复性",
          "Profile repeatability"
        ],
        [
          "±2 nm",
          "±2 nm"
        ]
      ],
      [
        [
          "曝光时间",
          "Exposure time"
        ],
        [
          "<10 ms",
          "<10 ms"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃基板形貌",
          "Glass substrate profiling"
        ],
        [
          "测量翘曲、厚度变化与表面缺陷。",
          "Measure warpage, thickness variation and surface defects."
        ]
      ],
      [
        [
          "光学元件",
          "Optical components"
        ],
        [
          "评价面形和折射率起伏。",
          "Evaluate surface form and refractive-index variation."
        ]
      ],
      [
        [
          "显示面板",
          "Display panels"
        ],
        [
          "比较贴合前后形变，检查异物。",
          "Compare deformation before and after bonding and inspect for foreign material."
        ]
      ]
    ]
  },
  "holo-wide": {
    "line": "inspection",
    "page": 30,
    "name": [
      "全息大幅面测量系统",
      "Large-area holographic measurement system"
    ],
    "summary": [
      "拼接多个视场，测量整片基板的翘曲和缺陷。",
      "Stitches multiple fields to map substrate warpage and defects."
    ],
    "principles": [
      [
        "记录物光与参考光的干涉图，通过数值重建恢复相位并计算三维形貌。",
        "A reference beam interferes with light from the sample. Numerical reconstruction recovers phase and yields a 3D surface profile."
      ]
    ],
    "specs": [
      [
        [
          "最大拼接视场",
          "Maximum stitched field"
        ],
        [
          "300 × 300 mm",
          "300 × 300 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "5 µm",
          "5 µm"
        ]
      ],
      [
        [
          "形貌测量重复性",
          "Profile repeatability"
        ],
        [
          "±2 nm",
          "±2 nm"
        ]
      ],
      [
        [
          "相位噪声",
          "Phase noise"
        ],
        [
          "<2 nm RMS",
          "<2 nm RMS"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃基板形貌",
          "Glass substrate profiling"
        ],
        [
          "测量翘曲、厚度变化与表面缺陷。",
          "Measure warpage, thickness variation and surface defects."
        ]
      ],
      [
        [
          "光学元件",
          "Optical components"
        ],
        [
          "评价面形和折射率起伏。",
          "Evaluate surface form and refractive-index variation."
        ]
      ],
      [
        [
          "显示面板",
          "Display panels"
        ],
        [
          "比较贴合前后形变，检查异物。",
          "Compare deformation before and after bonding and inspect for foreign material."
        ]
      ]
    ]
  },
  "holo-throughput": {
    "line": "inspection",
    "page": 32,
    "name": [
      "全息高通量测量系统",
      "High-throughput holographic measurement system"
    ],
    "summary": [
      "自动上下料，按批次记录整片形貌和异常。",
      "Automates loading and reports full-substrate profiles and defects by batch."
    ],
    "principles": [
      [
        "记录物光与参考光的干涉图，通过数值重建恢复相位并计算三维形貌。",
        "A reference beam interferes with light from the sample. Numerical reconstruction recovers phase and yields a 3D surface profile."
      ]
    ],
    "specs": [
      [
        [
          "最大拼接视场",
          "Maximum stitched field"
        ],
        [
          "300 × 300 mm",
          "300 × 300 mm"
        ]
      ],
      [
        [
          "横向分辨率",
          "Lateral resolution"
        ],
        [
          "5 µm",
          "5 µm"
        ]
      ],
      [
        [
          "形貌测量重复性",
          "Profile repeatability"
        ],
        [
          "±2 nm",
          "±2 nm"
        ]
      ],
      [
        [
          "300 mm 整片节拍",
          "Cycle per 300 mm substrate"
        ],
        [
          "≈30 s",
          "≈30 s"
        ]
      ]
    ],
    "applications": [
      [
        [
          "玻璃基板形貌",
          "Glass substrate profiling"
        ],
        [
          "测量翘曲、厚度变化与表面缺陷。",
          "Measure warpage, thickness variation and surface defects."
        ]
      ],
      [
        [
          "光学元件",
          "Optical components"
        ],
        [
          "评价面形和折射率起伏。",
          "Evaluate surface form and refractive-index variation."
        ]
      ],
      [
        [
          "显示面板",
          "Display panels"
        ],
        [
          "比较贴合前后形变，检查异物。",
          "Compare deformation before and after bonding and inspect for foreign material."
        ]
      ]
    ]
  },
  "laser-desktop": {
    "line": "processing",
    "page": 34,
    "name": [
      "桌面级玻璃激光加工系统",
      "Desktop glass laser processing system"
    ],
    "summary": [
      "桌面平台用于玻璃微孔、刻线和内部结构打样。",
      "Desktop platform for prototyping microholes, scribe lines and internal structures."
    ],
    "principles": [
      [
        "飞秒激光经整形后聚焦到玻璃内部，运动平台沿设定的三维路径移动焦点，逐点加工。",
        "A shaped femtosecond beam focuses inside glass. A motion stage follows a programmed 3D path to machine the material point by point."
      ]
    ],
    "specs": [
      [
        [
          "平均功率",
          "Average power"
        ],
        [
          "20 W",
          "20 W"
        ]
      ],
      [
        [
          "中心波长",
          "Center wavelength"
        ],
        [
          "1030 nm",
          "1030 nm"
        ]
      ],
      [
        [
          "脉冲宽度",
          "Pulse width"
        ],
        [
          "<300 fs",
          "<300 fs"
        ]
      ],
      [
        [
          "重复频率",
          "Repetition rate"
        ],
        [
          "100 kHz–1 MHz",
          "100 kHz–1 MHz"
        ]
      ],
      [
        [
          "加工幅面",
          "Working area"
        ],
        [
          "100 × 100 mm",
          "100 × 100 mm"
        ]
      ],
      [
        [
          "定位精度",
          "Positioning accuracy"
        ],
        [
          "±1 µm",
          "±1 µm"
        ]
      ],
      [
        [
          "最小加工特征",
          "Minimum feature size"
        ],
        [
          "5 µm",
          "5 µm"
        ]
      ]
    ],
    "applications": [
      [
        [
          "打样与研发",
          "Prototyping and R&D"
        ],
        [
          "验证新品工艺，比较加工参数。",
          "Validate new processes and compare machining parameters."
        ]
      ],
      [
        [
          "小批量生产",
          "Small-batch production"
        ],
        [
          "制作玻璃样品和小批量工件。",
          "Produce prototype glass parts and short runs."
        ]
      ],
      [
        [
          "产线配套",
          "Production integration"
        ],
        [
          "与检测设备配合，核对加工结果。",
          "Pair with inspection systems to verify machining results."
        ]
      ]
    ]
  },
  "laser-industrial": {
    "line": "processing",
    "page": 36,
    "name": [
      "工业级玻璃激光加工系统",
      "Industrial glass laser processing system"
    ],
    "summary": [
      "三轴联动加工玻璃微孔与内部结构，适配大幅面工件。",
      "Three-axis motion processes microholes and internal structures over a larger work area."
    ],
    "principles": [
      [
        "飞秒激光经整形后聚焦到玻璃内部，运动平台沿设定的三维路径移动焦点，逐点加工。",
        "A shaped femtosecond beam focuses inside glass. A motion stage follows a programmed 3D path to machine the material point by point."
      ]
    ],
    "specs": [
      [
        [
          "平均功率",
          "Average power"
        ],
        [
          "50 W",
          "50 W"
        ]
      ],
      [
        [
          "中心波长",
          "Center wavelength"
        ],
        [
          "1030 nm",
          "1030 nm"
        ]
      ],
      [
        [
          "脉冲宽度",
          "Pulse width"
        ],
        [
          "<300 fs",
          "<300 fs"
        ]
      ],
      [
        [
          "重复频率",
          "Repetition rate"
        ],
        [
          "100 kHz–2 MHz",
          "100 kHz–2 MHz"
        ]
      ],
      [
        [
          "加工幅面",
          "Working area"
        ],
        [
          "300 × 300 mm",
          "300 × 300 mm"
        ]
      ],
      [
        [
          "定位精度",
          "Positioning accuracy"
        ],
        [
          "±0.5 µm",
          "±0.5 µm"
        ]
      ],
      [
        [
          "最小加工特征",
          "Minimum feature size"
        ],
        [
          "3 µm",
          "3 µm"
        ]
      ]
    ],
    "applications": [
      [
        [
          "打样与研发",
          "Prototyping and R&D"
        ],
        [
          "验证新品工艺，比较加工参数。",
          "Validate new processes and compare machining parameters."
        ]
      ],
      [
        [
          "小批量生产",
          "Small-batch production"
        ],
        [
          "制作玻璃样品和小批量工件。",
          "Produce prototype glass parts and short runs."
        ]
      ],
      [
        [
          "产线配套",
          "Production integration"
        ],
        [
          "与检测设备配合，核对加工结果。",
          "Pair with inspection systems to verify machining results."
        ]
      ]
    ]
  },
  "laser-throughput": {
    "line": "processing",
    "page": 38,
    "name": [
      "高通量玻璃激光加工系统",
      "High-throughput glass laser processing system"
    ],
    "summary": [
      "四工位并行，自动上下料，面向批量玻璃加工。",
      "Four parallel stations and automatic loading support batch glass processing."
    ],
    "principles": [
      [
        "飞秒激光经整形后聚焦到玻璃内部，运动平台沿设定的三维路径移动焦点，逐点加工。",
        "A shaped femtosecond beam focuses inside glass. A motion stage follows a programmed 3D path to machine the material point by point."
      ]
    ],
    "specs": [
      [
        [
          "平均功率",
          "Average power"
        ],
        [
          "100 W",
          "100 W"
        ]
      ],
      [
        [
          "中心波长",
          "Center wavelength"
        ],
        [
          "1030 nm",
          "1030 nm"
        ]
      ],
      [
        [
          "脉冲宽度",
          "Pulse width"
        ],
        [
          "<300 fs",
          "<300 fs"
        ]
      ],
      [
        [
          "重复频率",
          "Repetition rate"
        ],
        [
          "100 kHz–2 MHz",
          "100 kHz–2 MHz"
        ]
      ],
      [
        [
          "加工幅面",
          "Working area"
        ],
        [
          "300 × 300 mm",
          "300 × 300 mm"
        ]
      ],
      [
        [
          "定位精度",
          "Positioning accuracy"
        ],
        [
          "±0.5 µm",
          "±0.5 µm"
        ]
      ],
      [
        [
          "300 mm 整片节拍",
          "Cycle per 300 mm substrate"
        ],
        [
          "≈40 s",
          "≈40 s"
        ]
      ]
    ],
    "applications": [
      [
        [
          "打样与研发",
          "Prototyping and R&D"
        ],
        [
          "验证新品工艺，比较加工参数。",
          "Validate new processes and compare machining parameters."
        ]
      ],
      [
        [
          "小批量生产",
          "Small-batch production"
        ],
        [
          "制作玻璃样品和小批量工件。",
          "Produce prototype glass parts and short runs."
        ]
      ],
      [
        [
          "产线配套",
          "Production integration"
        ],
        [
          "与检测设备配合，核对加工结果。",
          "Pair with inspection systems to verify machining results."
        ]
      ]
    ]
  },
  "tgv-drill": {
    "line": "processing",
    "page": 40,
    "name": [
      "TGV 玻璃打孔系统",
      "TGV glass drilling system"
    ],
    "summary": [
      "用于玻璃基板通孔、盲孔与微孔阵列加工，支持在线测量。",
      "Produces through, blind and arrayed vias in glass substrates with in-line measurement."
    ],
    "principles": [
      [
        "激光按孔位路径加工玻璃，在线测量孔径和孔深，记录每批加工结果。",
        "The laser machines programmed via positions. In-line measurements of diameter and depth are recorded for each batch."
      ]
    ],
    "specs": [
      [
        [
          "最小孔径",
          "Minimum via diameter"
        ],
        [
          "5 µm",
          "5 µm"
        ]
      ],
      [
        [
          "孔径一致性",
          "Diameter uniformity"
        ],
        [
          "±1 µm",
          "±1 µm"
        ]
      ],
      [
        [
          "加工幅面",
          "Working area"
        ],
        [
          "150 × 150 mm",
          "150 × 150 mm"
        ]
      ],
      [
        [
          "单孔加工时间",
          "Time per via"
        ],
        [
          "<0.3 s",
          "<0.3 s"
        ]
      ],
      [
        [
          "定位精度",
          "Positioning accuracy"
        ],
        [
          "±1 µm",
          "±1 µm"
        ]
      ]
    ],
    "applications": [
      [
        [
          "TGV 通孔与盲孔",
          "Through and blind glass vias"
        ],
        [
          "批量加工玻璃基板孔阵列。",
          "Produce via arrays in glass substrates."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "为玻璃转接板和中介层制作互连孔。",
          "Fabricate interconnect vias for glass interposers."
        ]
      ]
    ]
  },
  "bessel-drill": {
    "line": "processing",
    "page": 42,
    "name": [
      "振镜 + 贝塞尔玻璃打孔系统",
      "Galvanometer and Bessel-beam glass drilling system"
    ],
    "summary": [
      "面向厚玻璃的通孔与高深径比孔加工。",
      "Drills through-holes and high-aspect-ratio vias in thick glass."
    ],
    "principles": [
      [
        "振镜引导贝塞尔光束到目标孔位，沿玻璃厚度方向加工深孔并在线测量尺寸。",
        "A galvanometer directs the Bessel beam to each via position. The system machines through the glass thickness and measures via dimensions in line."
      ]
    ],
    "specs": [
      [
        [
          "最高深径比",
          "Maximum aspect ratio"
        ],
        [
          "10:1",
          "10:1"
        ]
      ],
      [
        [
          "最大玻璃厚度",
          "Maximum glass thickness"
        ],
        [
          "2 mm",
          "2 mm"
        ]
      ],
      [
        [
          "最小孔径",
          "Minimum via diameter"
        ],
        [
          "10 µm",
          "10 µm"
        ]
      ],
      [
        [
          "孔径一致性",
          "Diameter uniformity"
        ],
        [
          "±1.5 µm",
          "±1.5 µm"
        ]
      ],
      [
        [
          "单孔加工时间",
          "Time per via"
        ],
        [
          "<0.1 s",
          "<0.1 s"
        ]
      ]
    ],
    "applications": [
      [
        [
          "TGV 通孔与盲孔",
          "Through and blind glass vias"
        ],
        [
          "批量加工玻璃基板孔阵列。",
          "Produce via arrays in glass substrates."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "为玻璃转接板和中介层制作互连孔。",
          "Fabricate interconnect vias for glass interposers."
        ]
      ]
    ]
  },
  "substrate-cut": {
    "line": "processing",
    "page": 44,
    "name": [
      "玻璃基板切割系统",
      "Glass substrate cutting system"
    ],
    "summary": [
      "用于基板和盖板玻璃的精密分割，也可选配倒角和异形切割。",
      "Precision singulation for glass substrates and covers, with optional chamfering and contour cutting."
    ],
    "principles": [
      [
        "激光沿预定路径在玻璃内部形成改质层，再通过机械裂片分离工件。",
        "The laser forms a modified layer along the programmed path. Mechanical separation then divides the workpiece."
      ]
    ],
    "specs": [
      [
        [
          "切割精度",
          "Cutting accuracy"
        ],
        [
          "±5 µm",
          "±5 µm"
        ]
      ],
      [
        [
          "崩边",
          "Edge chipping"
        ],
        [
          "<10 µm",
          "<10 µm"
        ]
      ],
      [
        [
          "加工幅面",
          "Working area"
        ],
        [
          "300 × 300 mm",
          "300 × 300 mm"
        ]
      ],
      [
        [
          "最高切割速度",
          "Maximum cutting speed"
        ],
        [
          "500 mm/s",
          "500 mm/s"
        ]
      ],
      [
        [
          "最大玻璃厚度",
          "Maximum glass thickness"
        ],
        [
          "2 mm",
          "2 mm"
        ]
      ]
    ],
    "applications": [
      [
        [
          "面板与盖板",
          "Panels and cover glass"
        ],
        [
          "沿工件轮廓切割、裂片，并可选配倒角。",
          "Cut and separate panels along their contours, with optional chamfering."
        ]
      ],
      [
        [
          "先进封装",
          "Advanced packaging"
        ],
        [
          "按设计尺寸分割玻璃基板和转接板。",
          "Singulate glass substrates and interposers to their designed dimensions."
        ]
      ]
    ]
  }
};

const pageUrl = new URL(location.href);
const productKey = pageUrl.searchParams.get('item');
// Previously shared family links now open the corresponding catalog section.
const previousCatalogLinks = {
  lc: 'inspection', tgv: 'inspection', photoelastic: 'inspection', holography: 'inspection',
  ultralab: 'processing', 'processing-line': 'processing',
};
if (Object.hasOwn(previousCatalogLinks, productKey)) {
  const lang = pageUrl.searchParams.get('lang') === 'en' ? '?lang=en' : '';
  location.replace('products.html' + lang + '#catalog-' + previousCatalogLinks[productKey]);
}
const product = Object.hasOwn(products, productKey) ? products[productKey] : null;
const detail = document.getElementById('product-detail');
const missingProduct = document.getElementById('missing-product');
const languageButton = document.getElementById('product-language');

function makeElement(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function renderProduct(english) {
  const languageIndex = english ? 1 : 0;
  const text = pair => pair[languageIndex];
  const lang = english ? '?lang=en' : '';
  const home = 'index.html' + lang;
  const catalog = 'products.html' + lang + (product ? '#catalog-' + product.line : '');

  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.querySelector('[data-home-link]').href = home;
  document.querySelectorAll('[data-return-link]').forEach(link => { link.href = catalog; });
  languageButton.setAttribute('aria-label', english ? '切换为中文' : 'Switch to English');
  languageButton.hidden = false;
  if (!product) {
    missingProduct.hidden = false;
    document.title = english ? 'Product details · YIOTTA' : '产品详情 · 一尧科技';
    return;
  }

  const title = text(product.name);
  document.title = title + (english ? ' · YIOTTA' : ' · 一尧科技');
  document.querySelector('meta[name="description"]').content = text(product.summary);
  document.getElementById('product-line').textContent = text(productLines[product.line]);
  const heading = document.getElementById('product-title');
  const model = english ? null : /^(GDSS-20M(?:-[WR]01)?) (.+)$/.exec(title);
  if (model) {
    const code = makeElement('span', model[1]);
    code.className = 'model-code';
    heading.replaceChildren(code, document.createTextNode(model[2]));
  } else {
    heading.textContent = title;
  }
  document.getElementById('product-summary').textContent = text(product.summary);
  const image = document.getElementById('product-image');
  image.src = 'product-' + productKey + '.webp';
  image.alt = title;

  document.getElementById('product-principles').replaceChildren(
    ...product.principles.map(paragraph => makeElement('li', text(paragraph)))
  );
  document.getElementById('product-specifications').replaceChildren(
    ...product.specs.map(([label, value]) => {
      const row = document.createElement('div');
      row.append(makeElement('dt', text(label)), makeElement('dd', text(value)));
      return row;
    })
  );
  document.getElementById('product-applications').replaceChildren(
    ...product.applications.map(([name, description]) => {
      const item = document.createElement('li');
      item.append(makeElement('strong', text(name)), makeElement('p', text(description)));
      return item;
    })
  );
  document.getElementById('detail-navigation').setAttribute('aria-label', english ? 'Product detail navigation' : '产品详情导航');
  document.getElementById('product-contact').href = home + '#contact';
  const specPage = productKey === 'glass-disc' ? product.page : product.page + 1;
  const handbook = 'yiotta-product-handbook.pdf?v=46p#page=';
  const overviewLink = document.getElementById('product-handbook');
  overviewLink.href = handbook + product.page;
  overviewLink.textContent = english ? 'Product handbook · p. ' + product.page : '产品介绍手册 · 第 ' + product.page + ' 页';
  overviewLink.hidden = productKey === 'glass-disc';
  const specLink = document.getElementById('spec-handbook');
  specLink.href = handbook + specPage;
  specLink.textContent = productKey === 'glass-disc'
    ? (english ? 'Disc specifications in the handbook · p. ' : '手册中的盘片参数 · 第 ') + specPage + (english ? '' : ' 页')
    : (english ? 'Full specification table · p. ' : '查看完整参数表 · 第 ') + specPage + (english ? '' : ' 页');
  detail.hidden = false;
}

renderProduct(pageUrl.searchParams.get('lang') === 'en');
languageButton.addEventListener('click', () => {
  const english = document.documentElement.lang !== 'en';
  const url = new URL(location.href);
  if (english) url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
  renderProduct(english);
});
