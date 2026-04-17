import { createElement, type ReactNode } from 'react'
import { Op } from '@vibestartup/sdk-runtime'

export { Studio, useNumberParam, useStringParam, useBooleanParam, useParam, Ref, Link, Import, Code } from '@vibestartup/sdk-runtime'
export const PCB_KINDS = ['pcb', 'footprint', 'stackup'] as const

export type BoardProps = { widthMm: number; heightMm: number; layerCount?: number; thicknessMm?: number; children?: ReactNode }
export function Board(p: BoardProps) { return createElement(Op, { type: 'pcb.board', props: p }, p.children) }

export type StackupProps = { layers: { name: string; type: 'copper' | 'dielectric' | 'soldermask' | 'silkscreen'; thicknessMm: number; material?: string }[] }
export function Stackup(p: StackupProps) { return createElement(Op, { type: 'pcb.stackup', props: p }) }

export type LayerProps = { name: string; children?: ReactNode }
export function Layer(p: LayerProps) { return createElement(Op, { type: 'pcb.layer', props: { name: p.name } }, p.children) }

export type FootprintProps = { ref: string; at: [number, number]; rotDeg?: number; layer?: 'top' | 'bottom'; designator?: string; value?: string; children?: ReactNode }
export function Footprint(p: FootprintProps) { return createElement(Op, { type: 'pcb.footprint', props: p }, p.children) }

export type PadProps = { name: string; at: [number, number]; shape: 'round' | 'rect' | 'oval'; sizeMm: [number, number]; drillMm?: number; net?: string }
export function Pad(p: PadProps) { return createElement(Op, { type: 'pcb.pad', props: p }) }

export type TraceProps = { net: string; layer: string; widthMm: number; points: [number, number][] }
export function Trace(p: TraceProps) { return createElement(Op, { type: 'pcb.trace', props: p }) }

export type ViaProps = { at: [number, number]; drillMm: number; diameterMm: number; net?: string; fromLayer?: string; toLayer?: string }
export function Via(p: ViaProps) { return createElement(Op, { type: 'pcb.via', props: p }) }

export type NetProps = { name: string; class?: string }
export function Net(p: NetProps) { return createElement(Op, { type: 'pcb.net', props: p }) }

export type NetClassProps = { name: string; widthMm?: number; clearanceMm?: number; viaDrillMm?: number; viaDiameterMm?: number }
export function NetClass(p: NetClassProps) { return createElement(Op, { type: 'pcb.netclass', props: p }) }

export type AutoRouteProps = { include?: string[]; exclude?: string[]; passes?: number }
export function AutoRoute(p: AutoRouteProps) { return createElement(Op, { type: 'pcb.autoroute', props: p }) }

export type DesignRulesProps = { minTraceMm: number; minClearanceMm: number; minViaDrillMm: number; minViaDiameterMm: number }
export function DesignRules(p: DesignRulesProps) { return createElement(Op, { type: 'pcb.rules', props: p }) }

export type CopperPourProps = { net: string; layer: string; polygon: [number, number][]; clearanceMm?: number }
export function CopperPour(p: CopperPourProps) { return createElement(Op, { type: 'pcb.pour', props: p }) }

export type DrillProps = { at: [number, number]; diameterMm: number; platingEnabled?: boolean }
export function Drill(p: DrillProps) { return createElement(Op, { type: 'pcb.drill', props: p }) }
