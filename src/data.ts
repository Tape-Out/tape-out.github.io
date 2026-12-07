// 先写死。等工具那边齐了改由 `ran list --format json` 生成
export interface Shelf {
  key: string;
  name: string;
  note: string;
}

export const shelves: Shelf[] = [
  { key: 'ip', name: '基础 IP 与 PDK', note: '外设与总线：uart、gpio、spi、i2c、i3c、dma、aclint、aplic、mbox、usb2、usb3、typec；amba、tilelink、wishbone、noc；ECOS 55nm PDK 与 SRAM/PLL/DDR 宏（pdk-ecos55、sram-ecos55、pll-ecos55、ddr-ecos55）。' },
  { key: 'core', name: '核', note: '自研 rvcore（lacore、xxcore、aacore 待做），以及 picorv32、serv、hazard3、kianriscv、cores-veer-el2、ibex、cv32e40p、cva6、ao486、open-la500、nop-plus、vortex、verigpu、miaow、tiny-gpu 等上游核。' },
  { key: 'kit', name: '套件与流片', note: 'soc-mcu、soc-mpu、soc-smp、soc-amp（大小核异构 + U-Boot/Linux 启动验证）、soc-switch，以及 ECOS 2610 班车系列 to2610-*（to2610-amp 为 KianV + Hazard3 异构双核）。' },
  { key: 'sw', name: '软件与驱动', note: '驱动、示例程序、设备树与 U-Boot/Linux 验证流水线，随 spec 0.3 配置一并解出。' },
];

export const manifest: string[] = [
  'name: gpio',
  'params:',
  '  numPins:  { values: [8, 16, 32], default: 32 }',
  'features:',
  '  irq:      { default: true }',
  'contract:',
  '  ctrl:     { shape: regif, aw: 8, dw: 32 }',
  'emit:',
  '  pins:     [{ name: pins, type: GpioPins }]',
];
