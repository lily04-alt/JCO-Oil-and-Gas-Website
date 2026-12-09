# Image manifest

Every photograph on the site, where it appears, its source and its licence. The same list is shown to visitors on the **Image credits** page (`#/credits`), which is generated from `src/data/image-credits.json`.

All photos are representative stock or Commons images. None shows JCO staff, JCO jobs, client sites or JCO stock. Replace any of them with JCO's own photographs once supplied (see PLACEHOLDERS_TO_CONFIRM.md).

## No repeats: how it is checked

`npm run check` runs `scripts/check-images.ts`, which:

1. computes a perceptual fingerprint (64-bit difference hash) of every photo under `public/images` (brand artwork excluded), groups each photo with its own size variants, and fails if any two different photos are within 6 bits of each other;
2. fails if two credits entries point at the same source URL;
3. fails if a gallery photo is missing, has no alt text or has no credits entry.

Last run: **71 distinct photos, no repeats, 71 unique sources.** The check was also tested with a planted duplicate, which it caught (0 bits apart).

Variants: each photo ships as `name.webp` (about 1200 px wide) and `name-600.webp`; homepage scenes ship at 768, 1280 and 2560 px. Only one variant of each is listed below.

## Summary

| Folder | Photos | Used in | Licences |
|---|---|---|---|
| `scenes` | 3 | Homepage background stage (Ken Burns scenes) | CC BY-SA 4.0, CC0 |
| `equipment` | 40 | Service detail equipment cards and the Products & Equipment catalogue | CC BY-SA 4.0, CC BY-SA 3.0, CC BY 2.5, Public domain, CC BY 2.0, CC BY 3.0, CC0, CC BY 4.0 |
| `services` | 6 | Our Services cards and service detail headers | CC BY-SA 4.0, CC0, CC BY-SA 3.0, Pexels License |
| `markets` | 5 | Homepage Markets cards and market detail headers | CC BY 2.0, Pexels License, CC BY-SA 2.0, CC BY-SA 3.0 |
| `about` | 6 | Homepage About tiles | Pexels License, CC BY-SA 4.0 |
| `sourcing` | 11 | NEW: "Equipment we source" gallery in Our Services (Change 5) | Unsplash Licence |

## scenes (3)

Homepage background stage (Ken Burns scenes)

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `scenes/scene-1-1280.webp` | Aerial view of Whiting Refinery, October 2024.JPG | Pi.1415926535 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Aerial_view_of_Whiting_Refinery,_October_2024.JPG |
| `scenes/scene-2-1280.webp` | Refinery Tanks 1.jpg | Carl Young | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Refinery_Tanks_1.jpg |
| `scenes/scene-3-1280.webp` | Oil Platform Crew Transfer.jpg | GuavaTrain | CC0 | https://commons.wikimedia.org/wiki/File:Oil_Platform_Crew_Transfer.jpg |

## equipment (40)

Service detail equipment cards and the Products & Equipment catalogue

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `equipment/solenoid-valve.webp` | Solenoid coil of a pneumatic valve.jpg | Sarah Adrita | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Solenoid_coil_of_a_pneumatic_valve.jpg |
| `equipment/control-valve.webp` | Pneumatic Rack and Pinion Actuators.JPG | Z22 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Pneumatic_Rack_and_Pinion_Actuators.JPG |
| `equipment/pressure-regulator.webp` | Pressure-regulator hg.jpg | Hannes Grobe | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Pressure-regulator_hg.jpg |
| `equipment/centrifugal-pump.webp` | Centrifugal Pump.jpg | Saud | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Centrifugal_Pump.jpg |
| `equipment/pneumatic-pump.webp` | Membrane pump, polypropylene, 2016-10, pic01.jpg | Roman Mifek | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Membrane_pump,_polypropylene,_2016-10,_pic01.jpg |
| `equipment/fuel-transfer-pump.webp` | Internal gear pump (cut-away) (01).JPG | S.J. de Waard | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Internal_gear_pump_(cut-away)_(01).JPG |
| `equipment/mechanical-seal.webp` | Ultrananocrystalline diamond-coated pump seals.jpg | ENERGY.GOV | Public domain | https://commons.wikimedia.org/wiki/File:Ultrananocrystalline_diamond-coated_pump_seals.jpg |
| `equipment/air-compressor.webp` | Portable Air Compressor Chaudiere Falls Gatineau; Ottawa (40862447652).jpg | Michel Rathwell from Cornwall, Canada | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Portable_Air_Compressor_Chaudiere_Falls_Gatineau;_Ottawa_(40862447652).jpg |
| `equipment/diesel-engine.webp` | Cummins diesel engine QSK38 (01).JPG | S.J. de Waard | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Cummins_diesel_engine_QSK38_(01).JPG |
| `equipment/industrial-heater.webp` | Portable infrared electric heater used on a film set.jpg | Siarhei Besarab | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portable_infrared_electric_heater_used_on_a_film_set.jpg |
| `equipment/hydraulic-hose.webp` | Hydraulic Cylinder Hoses.JPG | TeWeBs | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Hydraulic_Cylinder_Hoses.JPG |
| `equipment/hose-coupling.webp` | Hydraulic hose fittings.JPG | Jstapko | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Hydraulic_hose_fittings.JPG |
| `equipment/torque-wrench.webp` | Hydraulic-wrench1.JPG | User:value-web | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Hydraulic-wrench1.JPG |
| `equipment/cylinder-seal-kit.webp` | Oring gr.jpg | de:User:Ilja (Gert Wrigge &amp; Ilja Gerhardt) | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Oring_gr.jpg |
| `equipment/pressure-transmitter.webp` | Pressure transmitter SIEMENS.jpg | ZianMan | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Pressure_transmitter_SIEMENS.jpg |
| `equipment/pressure-gauge.webp` | Pressure Gauge.jpg | In Transit | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Pressure_Gauge.jpg |
| `equipment/flow-meter.webp` | Automated needle valve with electric actuator.jpg | Ie edits | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Automated_needle_valve_with_electric_actuator.jpg |
| `equipment/level-switch.webp` | Float switch on.jpg | Martin Meise | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Float_switch_on.jpg |
| `equipment/ndt-instrument.webp` | Ultrasonic Testing Machine showing readings.jpg | Abhijit Nandi | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Ultrasonic_Testing_Machine_showing_readings.jpg |
| `equipment/gas-detector.webp` | Detector for Gas.jpg | Sansumaria at English Wikipedia | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Detector_for_Gas.jpg |
| `equipment/smoke-detector.webp` | Smoke detector (1).JPG | Georg Pik | Public domain | https://commons.wikimedia.org/wiki/File:Smoke_detector_(1).JPG |
| `equipment/fire-alarm-panel.webp` | Alarm control panel VERS PK4 TRIO-M.jpg | Georg Pik | CC0 | https://commons.wikimedia.org/wiki/File:Alarm_control_panel_VERS_PK4_TRIO-M.jpg |
| `equipment/atex-fan.webp` | Дымосос котельной.JPG | Georg Pik | Public domain | https://commons.wikimedia.org/wiki/File:%D0%94%D1%8B%D0%BC%D0%BE%D1%81%D0%BE%D1%81_%D0%BA%D0%BE%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9.JPG |
| `equipment/cable-gland.webp` | Presse-etoupe.jpg | 1-1111 | Public domain | https://commons.wikimedia.org/wiki/File:Presse-etoupe.jpg |
| `equipment/battery-storage.webp` | Desert Sunlight Battery Energy Storage System (52945816430).jpg | blmcalifornia | Public domain | https://commons.wikimedia.org/wiki/File:Desert_Sunlight_Battery_Energy_Storage_System_(52945816430).jpg |
| `equipment/mechanical-toolset.webp` | Mechanic's tool set with three socket wrenches and a variety of sockets from Blackhawk (cropped).jpg | J.C. Fields (Talk) (Uploads) | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Mechanic%27s_tool_set_with_three_socket_wrenches_and_a_variety_of_sockets_from_Blackhawk_(cropped).jpg |
| `equipment/flanges.webp` | Haltern am See, Silbersee III, Rohre -- 2025 -- 8555.jpg | Dietmar Rabich | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Haltern_am_See,_Silbersee_III,_Rohre_--_2025_--_8555.jpg |
| `equipment/pipe-fittings.webp` | Otvod steel.jpg | Луносвет | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Otvod_steel.jpg |
| `equipment/camlock-coupling.webp` | Camlock type A.JPG | SophiaSME | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Camlock_type_A.JPG |
| `equipment/line-pipe.webp` | STEGAL pipeline construction site Germany.jpg | Thuringius | CC0 | https://commons.wikimedia.org/wiki/File:STEGAL_pipeline_construction_site_Germany.jpg |
| `equipment/lab-equipment.webp` | Laboratory equipment.jpg | Belikov Maxim | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Laboratory_equipment.jpg |
| `equipment/welding-equipment.webp` | Submerged arc welder.lincoln.triddle.jpg | Unknown author | Public domain | https://commons.wikimedia.org/wiki/File:Submerged_arc_welder.lincoln.triddle.jpg |
| `equipment/blasting-unit.webp` | Sandblasting2.jpg | Stan Zurek | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Sandblasting2.jpg |
| `equipment/coating-sprayer.webp` | Airbrush or paint spray gun for furniture and wood works.jpg | Shixart1985 | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Airbrush_or_paint_spray_gun_for_furniture_and_wood_works.jpg |
| `equipment/protective-coating.webp` | LH2 Tank Construction Update (KSC-20211001-PH-GEB01 0017).jpg | NASA Kennedy Space Center / NASA/Glenn Benson | Public domain | https://commons.wikimedia.org/wiki/File:LH2_Tank_Construction_Update_(KSC-20211001-PH-GEB01_0017).jpg |
| `equipment/storage-tank.webp` | Refinery Tanks 4.jpg | Carl Young | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Refinery_Tanks_4.jpg |
| `equipment/nitrogen-cylinders.webp` | A nitrogen gas cylinder with pressure-relief devices.jpg | Seaborg | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:A_nitrogen_gas_cylinder_with_pressure-relief_devices.jpg |
| `equipment/cargo-skip.webp` | Veliki kontejner za smeće.jpg | Milicevic01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Veliki_kontejner_za_sme%C4%87e.jpg |
| `equipment/porta-cabin.webp` | Office Container.jpg | Adiadrn | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Office_Container.jpg |
| `equipment/industrial-chemicals.webp` | Galvanized chemical drums.jpg | Fumikas Sagisavas | CC0 | https://commons.wikimedia.org/wiki/File:Galvanized_chemical_drums.jpg |

## services (6)

Our Services cards and service detail headers

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `services/procurement.webp` | Small industrial control valve.jpg | Bitjungle | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Small_industrial_control_valve.jpg |
| `services/maintenance.webp` | Moscow, Bolotnaya Embankment, sandblasting granite, compressor Aug 2026 01.jpg | Retired electrician | CC0 | https://commons.wikimedia.org/wiki/File:Moscow,_Bolotnaya_Embankment,_sandblasting_granite,_compressor_Aug_2026_01.jpg |
| `services/fabrication.webp` | Welding Steel Plate.JPG | Kgequipment | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Welding_Steel_Plate.JPG |
| `services/inspection.webp` | Young Engineer at Electrical Substation in Nigeria | snazzy Photography | Pexels License | https://www.pexels.com/photo/young-engineer-at-electrical-substation-in-nigeria-33915172/ |
| `services/coating.webp` | Moscow, Bolotnaya Embankment, sandblasting granite, Aug 2026 02.jpg | Retired electrician | CC0 | https://commons.wikimedia.org/wiki/File:Moscow,_Bolotnaya_Embankment,_sandblasting_granite,_Aug_2026_02.jpg |
| `services/logistics.webp` | Alshaheen steel & welding llc steel work image.jpg | Alshaheen steel | CC0 | https://commons.wikimedia.org/wiki/File:Alshaheen_steel_%26_welding_llc_steel_work_image.jpg |

## markets (5)

Homepage Markets cards and market detail headers

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `markets/oil-gas-operators.webp` | North Sea Oil Rig (7573694644).jpg | Gary Bembridge from London, UK | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:North_Sea_Oil_Rig_(7573694644).jpg |
| `markets/oilfield-services.webp` | Men Wearing Hard Hats and Coveralls | Abasiakan | Pexels License | https://www.pexels.com/photo/men-wearing-hard-hats-and-coveralls-12555018/ |
| `markets/refining-petrochem.webp` | Baton Rouge Refinery Aerial (33297400065).jpg | formulanone from Huntsville, United States | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Baton_Rouge_Refinery_Aerial_(33297400065).jpg |
| `markets/power-manufacturing.webp` | Braemar Power Station.jpg | Steven Bradley | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Braemar_Power_Station.jpg |
| `markets/epc-contractors.webp` | Pipeline construction in Canada.jpg | Jason Woodhead | CC BY 2.0 | https://commons.wikimedia.org/wiki/File:Pipeline_construction_in_Canada.jpg |

## about (6)

Homepage About tiles

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `about/procurement.webp` | A Woman in a Hard Hat Looking at a Map | TUBARONES PHOTOGRAPHY | Pexels License | https://www.pexels.com/photo/a-woman-in-a-hard-hat-looking-at-a-map-11174197/ |
| `about/supplies.webp` | Duisburg, Landschaftspark Duisburg-Nord -- 2020 -- 7824-6.jpg | Dietmar Rabich | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Duisburg,_Landschaftspark_Duisburg-Nord_--_2020_--_7824-6.jpg |
| `about/maintenance.webp` | A Man using a Machine | Mikhail Nilov | Pexels License | https://www.pexels.com/photo/a-man-using-a-machine-9242289/ |
| `about/fabrication.webp` | Typical Pipe Spool Workshop.jpg | Belle Tong | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Typical_Pipe_Spool_Workshop.jpg |
| `about/inspection.webp` | Refinery Tanks 3.jpg | Carl Young | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Refinery_Tanks_3.jpg |
| `about/coordination.webp` | Engineers Looking on Documents | Kindel Media | Pexels License | https://www.pexels.com/photo/engineers-looking-on-documents-8487398/ |

## sourcing (11)

NEW: "Equipment we source" gallery in Our Services (Change 5)

| File | Title | Credit | Licence | Source |
|---|---|---|---|---|
| `sourcing/valves.webp` | White industrial pipes with red circular valves | Sylvain Miklaszewski | Unsplash Licence | https://unsplash.com/photos/PBhR1Kw1wXk |
| `sourcing/flanges.webp` | A close up view of a green machine | ThisisEngineering | Unsplash Licence | https://unsplash.com/photos/Z_VNYN7Z04I |
| `sourcing/pumps.webp` | A large blue machine in a room | CAPTAIN NICK | Unsplash Licence | https://unsplash.com/photos/mzORX7UtFMk |
| `sourcing/compressors.webp` | A close up of a machine that is blue | Jonathan Cooper | Unsplash Licence | https://unsplash.com/photos/69eRcyL73Uk |
| `sourcing/generators.webp` | A large white generator next to wall-mounted power inverters | Sergio Martins | Unsplash Licence | https://unsplash.com/photos/8L87M97U8T8 |
| `sourcing/tanks.webp` | Large industrial storage tanks under a clear blue sky | Energie-portal.sk | Unsplash Licence | https://unsplash.com/photos/dOsH-6EREiU |
| `sourcing/instrumentation.webp` | Pressure gauges and valves | Miguel Ángel Padriñán Alba | Unsplash Licence | https://unsplash.com/photos/eLaCt0BRQvU |
| `sourcing/hydraulics.webp` | A close up view of a yellow machine | Tatiana Zhukova | Unsplash Licence | https://unsplash.com/photos/E3mqhLHvfP8 |
| `sourcing/lifting.webp` | A large construction vessel with a crane at sea | J.f Manzanero | Unsplash Licence | https://unsplash.com/photos/0eqs4wjebyc |
| `sourcing/fire-safety.webp` | Four fire extinguishers lined up against a green wall | Jandira Sonnendeck | Unsplash Licence | https://unsplash.com/photos/wNDZ0uSCB5A |
| `sourcing/ppe.webp` | A man in a hard hat and safety gear working | MRC Témiscamingue | Unsplash Licence | https://unsplash.com/photos/lKqGI7IyBCw |

## Licence notes

- **Unsplash Licence** and **Pexels License**: free for commercial use and modification. Credit is not required, but it is given here anyway.
- **CC BY / CC BY-SA**: credit is required, and is given on the Image credits page. CC BY-SA images that have been resized are shared under the same licence.
- **CC0 / public domain**: no conditions.
- Brand files in `public/images/brand/` are derived from JCO's own logo and are not stock.
