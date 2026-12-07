export interface Shelf {
  key: string;
  name: string;
  note: string;
}

export const shelves: Shelf[] = [
  { key: 'ip', name: 'IP & Fabrics', note: 'Peripherals, interconnects, and 55nm macro views: uart, gpio, spi, i2c, i3c, dma, aclint, aplic, mbox, usb2, usb3, typec, pcie, amba, tilelink, wishbone, noc, and pdk.' },
  { key: 'core', name: 'Cores', note: 'First-party rvcore (with rvdbg and rvfi) plus picorv32, serv, hazard3, kianriscv, cores-veer-el2, ibex, cv32e40p, cva6, ao486, open-la500, nop-plus, vortex, and tiny-gpu.' },
  { key: 'kit', name: 'SoCs & Chips', note: 'Reference assemblies (soc-mcu, soc-mpu, soc-smp, soc-amp, soc-switch) and tape-out designs (to2610-kvc, to2610-amp, to2610-smp, to2610-smt, to2610-noc, to2610-router, to2610-switch, to2610-npu, to2610-gpu, to2610-soc).' },
  { key: 'sw', name: 'Software & Verification', note: 'Generated register headers, SystemRDL/IP-XACT exports, device trees, U-Boot, and Linux verification pipelines.' },
];

export const manifest: string[] = [
  'name: gpio',
  'params:',
  '  numPins:  { values: [8, 16, 32], default: 32 }',
  'features:',
  '  irq:      { default: true }',
  'contract:',
  '  ctrl:     { shape: flat, aw: 8, dw: 32 }',
  'emit:',
  '  ctrl:     regs',
];
