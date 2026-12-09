const productLines = {
  storage: ['玻璃光存储', 'Glass optical storage'],
  inspection: ['玻璃检测', 'Glass inspection'],
  processing: ['玻璃加工', 'Glass processing'],
};

const products = {
  'gdss-system': {
    line: 'storage', page: 10,
    name: ['GDSS-20M 玻璃光盘存储系统', 'GDSS-20M glass disc storage system'],
    summary: ['将激光刻写、自动盘库与回读校验集成在一台机柜中，支持长期归档、按需调阅与数据校验。', 'A single cabinet integrates laser writing, an automated disc library and read-back verification for long-term archives and on-demand retrieval.'],
    principles: [
      ['写入单元按归档任务将数据编码后，通过飞秒激光写入石英玻璃内部。', 'The writing module encodes archive jobs and records the data inside fused silica using a femtosecond laser.'],
      ['盘库根据索引自动取放盘片。读取单元回读并校验文件，确认数据可完整还原。', 'The library uses an index to load and return discs automatically. The reader verifies that the recorded files can be recovered.'],
    ],
    specs: [
      [['单库容量', 'Capacity per library'], ['200 PB，含自动换盘机构', '200 PB, with automated disc exchange']],
      [['盘片容量', 'Capacity per disc'], ['TB 级，单盘理论最高 360 TB', 'TB class, with a theoretical maximum of 360 TB per disc']],
      [['集成单元', 'Integrated modules'], ['写入、盘库、读取与校验', 'Writing, disc library, reading and verification']],
      [['归档方式', 'Archival mode'], ['一次写入，盘片支持离线保存', 'Write once, with offline disc storage']],
    ],
    applications: [
      [['数据中心冷数据', 'Data-center cold data'], ['为长期留存且访问频率较低的文件提供归档层。', 'An archival tier for long-retention files accessed infrequently.']],
      [['档案馆与图书馆', 'Archives and libraries'], ['长期保存原始档案和数字馆藏。', 'Long-term retention of original records and digital collections.']],
      [['大科学装置', 'Large research facilities'], ['归档需保留的实验原始记录和观测数据。', 'Archiving original experimental and observational data.']],
    ],
  },
  'gdss-writer': {
    line: 'storage', page: 11,
    name: ['玻璃光盘刻录机', 'Glass disc writer'],
    summary: ['GDSS-20M 系列桌面级写入设备，可就近部署在数据产生现场，用于单机刻写与小批量归档。', 'A desktop writer in the GDSS-20M series, designed for deployment near the data source and for small archival batches.'],
    principles: [
      ['将待归档文件转化为刻写序列，飞秒激光聚焦到玻璃内部，形成可识别的纳米级记录点。', 'The system encodes files and focuses femtosecond laser pulses inside the glass to create readable nanoscale recording points.'],
      ['设备一次装载可完成整盘刻写。写好的玻璃光盘可转移至归档地点，由读取光驱调阅。', 'A full disc can be written in a single load and then transferred to an archive for retrieval with a reader.'],
    ],
    specs: [
      [['设备形态', 'Form factor'], ['桌面级写入单机', 'Desktop writing unit']],
      [['读写能力', 'Recording capability'], ['一次装载完成整盘刻写', 'Full-disc writing in one load']],
      [['部署方式', 'Deployment'], ['靠近数据产生地点，可独立使用或并入存储系统', 'Near the data source, as a stand-alone unit or part of a storage system']],
    ],
    applications: [
      [['现场归档', 'On-site archiving'], ['在实验室、产线或机房就近制作归档盘。', 'Create archive discs near a lab, production line or equipment room.']],
      [['小批量制作与离线交付', 'Small batches and offline delivery'], ['将写好的盘片交付给异地档案库或项目合作方。', 'Transfer recorded discs to an off-site archive or project partner.']],
    ],
  },
  'gdss-reader': {
    line: 'storage', page: 11,
    name: ['玻璃光盘读取光驱', 'Glass disc reader'],
    summary: ['独立只读光驱，适用于现有归档流程中的光盘调阅、异地回读和定期校验。', 'An independent read-only drive for disc retrieval, off-site read-back and periodic verification.'],
    principles: [
      ['光学成像系统测量已写入体素的双折射信号，软件识别其光学状态并解码还原文件。', 'The optical imaging system measures the birefringence of written voxels. Software identifies the optical states and decodes the file.'],
      ['读取端无需接入原写入设备，可在独立归档节点进行校验或调阅。', 'An archive can retrieve and verify discs without having the original writer on site.'],
    ],
    specs: [
      [['读写能力', 'Read and write capability'], ['只读，不执行写入', 'Read-only']],
      [['部署位置', 'Deployment'], ['归档端或异地节点', 'Archive or remote site']],
      [['系统集成', 'Integration'], ['可独立使用，可并入现有归档流程', 'Stand-alone operation or integration into an existing archive workflow']],
    ],
    applications: [
      [['异地档案调阅', 'Off-site retrieval'], ['从异地保存的玻璃光盘还原所需文件。', 'Recover requested files from discs stored off-site.']],
      [['归档数据校验', 'Archive verification'], ['定期回读归档盘，对文件进行核验。', 'Periodically read discs to verify archived files.']],
    ],
  },
  'glass-disc': {
    line: 'storage', page: 12,
    name: ['玻璃光盘（GOD）', 'Glass optical disc (GOD)'],
    summary: ['以石英玻璃为介质，用于一次写入、后续可多次调阅的长期归档。', 'Fused-silica media for long-term archives written once and read multiple times.'],
    principles: [
      ['飞秒激光在玻璃内部逐点写入纳米级结构。体素的三个空间位置和两种光学属性共同用于编码。', 'A femtosecond laser creates nanoscale structures inside the glass. The encoding uses spatial coordinates and two optical properties per voxel.'],
      ['读取时测量体素的光学响应并还原数据。玻璃盘片离线静置时无需持续供电。', 'A reader measures the optical response of the voxels and recovers the data. The stored disc requires no continuous power.'],
    ],
    specs: [
      [['盘片规格', 'Disc dimensions'], ['直径 120 mm × 厚 2 mm', '120 mm diameter × 2 mm thickness']],
      [['单盘容量', 'Capacity per disc'], ['理论最高 360 TB', 'Theoretical maximum of 360 TB']],
      [['写入维度', 'Recording dimensions'], ['X / Y / Z、结构取向、双折射相位延迟', 'X / Y / Z, orientation and birefringent retardance']],
      [['介质保存', 'Media storage'], ['可离线静置保存', 'Supports offline storage']],
    ],
    applications: [
      [['数字档案与合规留存', 'Digital records and compliance retention'], ['留存适合一次写入的原始记录或凭证。', 'Retain original records or evidence suited to write-once media.']],
      [['长期数据归档', 'Long-term archiving'], ['保存无需频繁调阅的科研和文博数据。', 'Store research and cultural heritage data accessed infrequently.']],
    ],
  },
  lc: {
    line: 'inspection', page: 14,
    name: ['液晶双折射显微镜', 'Liquid-crystal birefringence microscope'],
    summary: ['通过偏振光观察样品中的光程差，用于量化玻璃内部应力分布。', 'Uses polarized light to measure optical retardation and quantify internal stress distribution in glass.'],
    principles: [
      ['偏振光穿过玻璃，液晶调制元件切换相位状态，由相机采集图像。', 'Polarized light passes through the glass. A liquid-crystal modulator varies the phase state while a camera records images.'],
      ['软件解算双折射光程差，输出应力分布及剖面曲线。电动版本可按网格自动采样。', 'Software calculates birefringent retardation and produces stress maps and profiles. A motorized configuration supports automated grid sampling.'],
    ],
    specs: [
      [['液晶绿光（手动）', 'Green light · manual'], ['绿光光源与手动载物台', 'Green light source and manual stage']],
      [['液晶红外（手动）', 'Infrared · manual'], ['长波光源，面向厚样或镀膜件', 'Long-wavelength source for thick or coated samples']],
      [['液晶绿光（电动）', 'Green light · motorized'], ['电动载物台，支持网格采点和整片成图', 'Motorized stage for grid sampling and full-sheet mapping']],
    ],
    applications: [
      [['TGV 与玻璃基板', 'TGV and glass substrates'], ['筛查通孔或盲孔周边的残余应力。', 'Screen for residual stress around through-holes and blind vias.']],
      [['显示与封装', 'Displays and packaging'], ['检测面板、盖板玻璃的来料应力。', 'Inspect stress in incoming panel and cover glass.']],
      [['特种玻璃研发', 'Specialty glass R&D'], ['对比配方或工艺变更前后的应力表现。', 'Compare stress before and after material or process changes.']],
    ],
  },
  tgv: {
    line: 'inspection', page: 15,
    name: ['TGV 玻璃检测系统', 'Through-glass via (TGV) inspection system'],
    summary: ['测量玻璃通孔的几何特征并识别孔口缺陷，覆盖打样验证和产线全检。', 'Measures through-glass via geometry and detects edge defects, from prototype validation to in-line inspection.'],
    principles: [
      ['显微成像与电动载物台配合，对通孔阵列逐区扫描，再将局部图像拼接成整片图。', 'Microscopic imaging and a motorized stage capture the via array in sections and stitch the images together.'],
      ['算法测量孔径、圆度、锥度和孔位偏差，识别孔口崩边、裂纹并标记异常孔。', 'Image analysis measures diameter, roundness, taper and position error and flags chipped or cracked vias.'],
    ],
    specs: [
      [['TGV 低配版', 'Standard TGV'], ['基础光学与手动上下料', 'Standard optics and manual loading']],
      [['液晶 TGV 高配版', 'Advanced liquid-crystal TGV'], ['液晶光学配置，适合中小批量全检', 'Liquid-crystal optics for full inspection of small to mid-sized batches']],
      [['液晶 TGV 高通量', 'High-throughput liquid-crystal TGV'], ['自动上下料与多工位并行', 'Automated loading and parallel stations']],
      [['检测输出', 'Outputs'], ['单孔测量值、异常标记和整片缺陷分布', 'Per-via measurements, outlier flags and full-sheet defect maps']],
    ],
    applications: [
      [['玻璃通孔阵列', 'Through-glass via arrays'], ['批量判定孔形、孔位和孔口缺陷。', 'Assess via shape, location and edge defects in batches.']],
      [['玻璃基板与先进封装', 'Glass substrates and advanced packaging'], ['用于微孔阵列的整片测量及转接板出货检验。', 'Full-sheet measurement of microvia arrays and outgoing interposer inspection.']],
    ],
  },
  photoelastic: {
    line: 'inspection', page: 16,
    name: ['光弹式双折射测量', 'Photoelastic birefringence measurement'],
    summary: ['测量玻璃与晶体的微弱双折射，覆盖关键区域精测和大面积应力扫描。', 'Measures weak birefringence in glass and crystals, from detailed region measurements to large-area stress scans.'],
    principles: [
      ['光弹调制器高速改变偏振态，锁相检测从信号中提取微弱双折射响应并抑制噪声。', 'A photoelastic modulator varies polarization rapidly. Lock-in detection extracts weak birefringence signals and suppresses noise.'],
      ['检测结果可形成应力分布、光程差点阵及报告。', 'Outputs include stress maps, retardation grids and reports.'],
    ],
    specs: [
      [['光弹显微镜（电动）', 'Motorized photoelastic microscope'], ['电动载物台，小视场高分辨率', 'Motorized stage with high resolution over a small field']],
      [['光弹式测量系统', 'Photoelastic measurement system'], ['含分析软件和报告输出', 'Analysis software and report export']],
      [['光弹式高通量', 'High-throughput photoelastic system'], ['自动上下料，支持连续批量检测', 'Automated loading for continuous batch inspection']],
    ],
    applications: [
      [['光学玻璃与晶体', 'Optical glass and crystals'], ['评估残余应力与双折射均匀性。', 'Evaluate residual stress and birefringence uniformity.']],
      [['半导体与封装', 'Semiconductors and packaging'], ['分析晶圆和键合界面的应力分布。', 'Map stress in wafers and bonded interfaces.']],
      [['实验室计量', 'Laboratory metrology'], ['用于应力标准件的比对和量值传递。', 'Compare stress reference samples and transfer calibration values.']],
    ],
  },
  holography: {
    line: 'inspection', page: 17,
    name: ['全息成像测量', 'Holographic imaging and metrology'],
    summary: ['利用数字全息进行非接触测量，获取样品的相位图、三维形貌或缺陷分布。', 'Digital holography enables non-contact measurement of phase, 3D profiles and defect distributions.'],
    principles: [
      ['记录物光与参考光的干涉图。单次曝光覆盖整个视场，再通过数值重建获得相位分布。', 'An interferogram records light from the sample and reference beam. A single exposure covers the field of view, and numerical reconstruction recovers phase.'],
      ['对大幅面样品，可将多个视场拼接成整片测量结果。', 'Multiple fields of view can be stitched to measure a full sheet.'],
    ],
    specs: [
      [['全息显微系统', 'Holographic microscopy'], ['小视场、高横向分辨率', 'Small field of view and high lateral resolution']],
      [['全息大幅面', 'Large-area holographic system'], ['大视场拼接，可覆盖整片样品', 'Stitched fields of view for full-sheet coverage']],
      [['全息高通量系统', 'High-throughput holographic system'], ['自动上下料与批量结果输出', 'Automated loading and batch output']],
    ],
    applications: [
      [['玻璃基板形貌', 'Glass substrate profiling'], ['测量翘曲、厚度变化或表面缺陷。', 'Measure warpage, thickness variations or surface defects.']],
      [['光学元件检测', 'Optical component inspection'], ['定量评价面形与折射率起伏。', 'Quantify surface form and refractive-index variation.']],
      [['材料与器件研发', 'Materials and device R&D'], ['无损观察透明介质的内部结构。', 'Observe internal structures in transparent media without damaging the sample.']],
    ],
  },
  ultralab: {
    line: 'processing', page: 19,
    name: ['ULTRALAB 桌面级飞秒微纳加工工作站', 'ULTRALAB desktop femtosecond fabrication workstation'],
    summary: ['为高校、科研机构与企业研发部门设计的桌面级平台，用于打样及小批量微纳加工。', 'A desktop microfabrication platform for research labs and industrial R&D, designed for prototyping and small batches.'],
    principles: [
      ['系统集成全风冷飞秒激光器、运动控制及加工软件，通过物镜将脉冲聚焦到样品的指定位置。', 'The workstation combines an air-cooled femtosecond laser, motion control and software to focus pulses at programmed positions in a sample.'],
      ['运动平台按加工路径改变焦点与样品的相对位置，实现材料内部刻写、微孔制备或微结构成形。', 'The motion stage moves the sample relative to the focus to write internal structures, form microvias or fabricate microstructures.'],
    ],
    specs: [
      [['激光波长 / 功率', 'Laser wavelength / power'], ['1035 ± 5 nm / > 10 W', '1035 ± 5 nm / > 10 W']],
      [['单脉冲能量 / 重复频率', 'Pulse energy / repetition rate'], ['> 10 μJ / 1 MHz', '> 10 μJ / 1 MHz']],
      [['激光脉宽', 'Pulse duration'], ['< 290 fs，典型值 < 240 fs', '< 290 fs, typical < 240 fs']],
      [['线性位移台行程', 'Linear stage travel'], ['X 100 mm / Y 100 mm / Z 30 mm', 'X 100 mm / Y 100 mm / Z 30 mm']],
      [['定位 / 重复定位精度', 'Position accuracy / repeatability'], ['± 500 nm / ± 250 nm', '± 500 nm / ± 250 nm']],
      [['线性位移台最大速度', 'Maximum linear stage speed'], ['10 mm/s', '10 mm/s']],
      [['转轴重复定位 / 绝对对位精度', 'Rotary-axis repeatability / absolute accuracy'], ['± 3 arcsec / ± 6 arcsec', '± 3 arcsec / ± 6 arcsec']],
      [['物镜数值孔径', 'Objective numerical aperture'], ['0.1–0.7', '0.1–0.7']],
    ],
    applications: [
      [['透明材料内部加工', 'Internal machining of transparent materials'], ['在玻璃或晶体中加工微结构和三维光波导。', 'Write microstructures and 3D waveguides inside glass or crystals.']],
      [['玻璃通孔与微流控', 'Glass vias and microfluidics'], ['用于玻璃微孔、通孔打样及芯片沟道局部加工。', 'Prototype glass microvias and process selected areas of microfluidic channels.']],
      [['双光子 3D 打印', 'Two-photon 3D printing'], ['在光刻胶内部形成微米级三维结构。', 'Form micrometer-scale 3D structures inside photoresist.']],
    ],
  },
  'processing-line': {
    line: 'processing', page: 20,
    name: ['工业级加工、打孔与切割设备', 'Industrial processing, drilling and cutting equipment'],
    summary: ['五款面向产线的设备，覆盖玻璃激光加工、通孔阵列制备与基板划片。', 'Five production-oriented systems for glass laser processing, via-array fabrication and substrate dicing.'],
    principles: [
      ['工业级系统采用封闭光路，按工件与加工任务执行激光成形。高通量机型通过多工位或自动上下料支持批量处理。', 'Industrial systems use an enclosed beam path for laser processing. High-throughput configurations support batch work with multiple stations or automated loading.'],
      ['TGV 系统面向通孔阵列。振镜与贝塞尔光束组合用于厚板和异形孔，基板切割设备用于划片与外形切割。', 'TGV systems produce via arrays. Galvanometer scanning with a Bessel beam serves thicker glass and irregular holes, while substrate cutting systems handle dicing and contours.'],
    ],
    specs: [
      [['工业级玻璃激光加工系统', 'Industrial glass laser processing'], ['落地机柜、封闭光路', 'Floor-standing cabinet and enclosed beam path']],
      [['高通量玻璃激光加工系统', 'High-throughput glass laser processing'], ['多工位或自动上下料', 'Multiple stations or automated loading']],
      [['TGV 玻璃打孔系统', 'TGV drilling system'], ['支持玻璃通孔阵列批量打孔', 'Batch fabrication of through-glass via arrays']],
      [['振镜 + 贝塞尔玻璃打孔系统', 'Galvanometer and Bessel-beam drilling'], ['振镜扫描与贝塞尔光束组合', 'Galvanometer scanning with a Bessel beam']],
      [['玻璃基板切割系统', 'Glass substrate cutting'], ['基板划片与外形切割', 'Substrate dicing and contour cutting']],
    ],
    applications: [
      [['玻璃基板与先进封装', 'Glass substrates and advanced packaging'], ['用于制备玻璃转接板的通孔阵列和基板外形。', 'Fabricate via arrays and substrate contours for glass interposers.']],
      [['连续生产与批量加工', 'Continuous and batch production'], ['按工件规格、加工方式与产线节拍选型。', 'Select a configuration based on part dimensions, process and line cycle time.']],
    ],
  },
};

const pageUrl = new URL(location.href);
const productKey = pageUrl.searchParams.get('item');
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
  const home = english ? 'index.html?lang=en' : 'index.html';
  const catalogHash = product ? '#catalog-' + product.line : '#solutions';

  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.querySelector('[data-home-link]').href = home;
  document.querySelectorAll('[data-return-link]').forEach(link => { link.href = home + catalogHash; });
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
  const model = english ? null : /^(GDSS-20M|ULTRALAB) (.+)$/.exec(title);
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
  document.getElementById('product-handbook').href = 'yiotta-product-handbook.pdf#page=' + product.page;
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
