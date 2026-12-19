# 数据问题清单（2026-12-19）

> 2026-12-19 业主「全部确认」后，第 1–4 项已订正（TB-500 改 43 肽序列、BBKG80 MW 7,129.4 Da、CJC with DAC CAS 446262-90-4、PT-141 改 -OH 游离酸）。以下表保留原文记录；第 5–7 项仍开放。新增 GHK-Cu CAS 疑点。

修复轮中已按可核验来源改正的：MOTS-c MW 1637.8 → 2174.6 Da、CAS N/A → 1627580-64-6（PubChem）；AOD9604 描述里的 methionine oxidation → disulfide mispairing（该序列无 Met）。

以下未改，需要业务确认后统一：

| # | 产品 | 冲突 | 现值 | 备注 |
|---|---|---|---|---|
| 1 | tb-500 | MW/CAS vs sequence | mw 4963.5 Da, cas 77591-33-4, seq LKKTETQEKQAGDAGE (16 aa) | MW 与 CAS 都对应全长 thymosin β4 (43 aa)；16 肽理论 ~1732.9 Da。需确认出货形态 |
| 2 | bbkg80 | MW vs 组分和 | 7460.2 Da vs 1419.6+403.9+4963.5+342.4=7129.4 | 差 330.8 Da；若 TB-500 按 16 肽则更低 |
| 3 | cjc-1295-with-dac / cjc-1295-no-dac | 共用 CAS 863288-34-0 | 两个 MW 不同 3647.2 / 3368.0 | 多个 catalog 同挂，需确认 DAC 形态 CAS |
| 4 | pt-141 / melanotan-2-acetate | sequence 字段完全相同 | 1025.2 Da vs 1024.2 Da | bremelanotide 与 MT-2 末端状态不同 |
| 5 | 全站 | 注册号 / 注册地址 | compliance 页写 available on request | 业主提供后写入 |
| 6 | 全站 | sameAs | 未加 | 无可核验官方账号 |
| 7 | 全站 | KPI 数字 500+ institutions 等 | 全站一致、无出处 | 建议标注 company-provided |

## 2026-12-19 Round 3 已订正

| # | 产品 | 订正 | 依据 |
|---|---|---|---|
| 1 | tb-500 | sequence → 43 肽 `Ac-SDKPDMAEIEKFDKSKLKKTETQEKNPLPSKETIEQEKQAGES`，文案同步 | CAS 77591-33-4 / MW 4963.5 = 全长 Tβ4，复算 4963.54 |
| 2 | bbkg80 | mw 7460.2 → 7129.4（4 组分之和） | 1419.6+403.9+4963.5+342.4 |
| 3 | cjc-1295-with-dac | CAS → 446262-90-4 | PubChem CID 91971820 |
| 4 | pt-141 | sequence → `…-OH`（free acid），文案同步 | PubChem CID 9941379 / Vyleesi label |

新增疑点（未改）：GHK-Cu CAS `49557-75-7` 是 GHK 游离肽；铜络合物 CAS 为 `89030-95-5`（402.92 Da）。
