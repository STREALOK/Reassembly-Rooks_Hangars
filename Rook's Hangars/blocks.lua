-- Rook's Hangars: stock drone launchers as the game's own block dump writes them, each with one field
-- added (shroud: a cradle for the parked drone, in the block's own colours). Made by the Reassembly
-- lane's build tool; safe to rebuild.
{
  {313, features=LAUNCHER, fillColor=0x901e30, fillColor1=0xbc121d, lineColor=0xff0100,
    replicateBlock=
    {command={}, lifetime=10, features=COMMAND|THRUSTER|GENERATOR|LASER|TORQUER|FREERES|NOCLIP_ALLY,
      capacity=100, fillColor=0x901e30, fillColor1=0xbc121d, lineColor=0xff0100, thrusterColor=0x90ffffff,
      thrusterColor1=0x90ff8000, laser={power=3, width=2, damage=100, color=0x7fff2100,
        range=400}, group=3, shape=MISSILE, points=5, durability=0.5, density=0.15,
      powerCapacity=120, thrusterForce=4000, torquerTorque=5000, generatorCapacityPerSec=40,
      sort=-99995, barrelTaper=0}, group=3, shape=RECT_LAUNCHER, name="Drone Launcher",
    points=77, durability=0.5, density=0.15, launcherPower=200, launcherOutSpeed=50,
    sort=110077,
    shroud={{shape=8786, size={6.2, 2.4}, offset={-3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={-3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}}},
  {319, features=LAUNCHER, fillColor=0xe0da40, fillColor1=0xec8326, lineColor=0xff0100,
    replicateBlock=
    {command={}, lifetime=10, features=COMMAND|THRUSTER|GENERATOR|LASER|TORQUER|FREERES|NOCLIP_ALLY,
      capacity=100, fillColor=0xff8000, fillColor1=0xff4d00, lineColor=0xff0100, thrusterColor=0x90ffffff,
      thrusterColor1=0x90ff8000, laser={power=3, width=4, damage=-100, color=0x3fffdf00,
        range=400, immobilizeForce=3000}, group=3, shape=MISSILE_SHORT, points=5,
      durability=0.5, density=0.15, powerCapacity=120, thrusterForce=3000, torquerTorque=5000,
      generatorCapacityPerSec=40, sort=-99995, barrelTaper=0}, group=3, shape=RECT_LAUNCHER,
    name="Nanoassembler Drone Launcher", points=37, durability=0.5, density=0.15,
    replicateTime=2, launcherPower=200, launcherOutSpeed=50, sort=110037,
    shroud={{shape=8786, size={6.2, 1.875}, offset={-4.062, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.75}, offset={-4.062, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 1.875}, offset={4.062, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.75}, offset={4.062, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 1.875}, offset={4.062, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.75}, offset={4.062, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 1.875}, offset={-4.062, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.75}, offset={-4.062, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}}},
  {412, features=LAUNCHER, fillColor=0x20201b, fillColor1=8267, lineColor=0x69e81d,
    replicateBlock=
    {command={}, lifetime=10, features=COMMAND|THRUSTER|GENERATOR|CANNON|TORQUER|FREERES|NOCLIP_ALLY,
      capacity=100, fillColor=0x69e81d, fillColor1=0x42b573, lineColor=0x769f5, thrusterColor=0x90800000,
      thrusterColor1=0x90804040, cannon={roundsPerSec=5, roundsPerBurst=4, burstyness=0.3,
        muzzleVel=800, spread=0.05, power=8, damage=15, range=700, color=0x769f5},
       group=4, shape=MISSILE, points=3, durability=0.5, density=0.15, powerCapacity=120,
      thrusterForce=4000, torquerTorque=4000, generatorCapacityPerSec=40, sort=-99997},
     group=4, shape=RECT_LAUNCHER, name="Drone Launcher", points=41, durability=0.5,
    density=0.15, launcherPower=200, sort=110041,
    shroud={{shape=8786, size={6.2, 2.4}, offset={-3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={-3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}}},
  {15010, features=LAUNCHER, fillColor=0x808080, fillColor1=0x505050, lineColor=0xf4f0c4,
    replicateBlock=
    {command={}, lifetime=8, features=COMMAND|THRUSTER|GENERATOR|LASER|TORQUER|FREERES|CHARGING|NOCLIP_ALLY|ONEUSE,
      capacity=100, fillColor=0x505050, fillColor1=0x378b2f, lineColor=0xf4f0c4, thrusterColor=0x9054f5c4,
      thrusterColor1=0x90cff5e9, laser={power=18, width=4, damage=300, color=0x7f97ee2f,
        range=700}, group=15, shape=MISSILE, points=6, durability=0.5, density=0.15,
      powerCapacity=120, thrusterForce=2000, torquerTorque=4000, generatorCapacityPerSec=40,
      sort=-99994, barrelTaper=0}, group=15, shape=RECT_LAUNCHER, name="Gauss Drone",
    points=44, durability=2, density=0.15, blurb="Single Use pulse weapon drones",
    replicateTime=2, launcherPower=50, launcherOutSpeed=50, sort=110044,
    shroud={{shape=8786, size={6.2, 2.4}, offset={-3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, -5.1, 0.045}, angle=-1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, -7.3, 0.05}, angle=-1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}, {shape=8786, size={6.2, 2.4}, offset={-3.25, 5.1, 0.045}, angle=1.5708, tri_color_id=1, tri_color1_id=1, line_color_id=2}, {size={1.2, 0.96}, offset={-3.25, 7.3, 0.05}, angle=1.5708, tri_color_id=2, tri_color1_id=2, line_color_id=2}}}
}
