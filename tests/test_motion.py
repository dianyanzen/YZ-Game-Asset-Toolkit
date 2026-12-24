import math
import unittest
from yz_asset_toolkit.motion import contact, gait, jump, wind


class MotionTests(unittest.TestCase):
    def test_jump_physical_reference(self):
        r = jump(1.25)
        v, t, g = r['launch_speed_m_s'], r['apex_time_s'], r['gravity_m_s2']
        self.assertAlmostEqual(v*t - .5*g*t*t, 1.25)
        self.assertAlmostEqual(v*r['flight_time_s'] - .5*g*r['flight_time_s']**2, 0)
        self.assertAlmostEqual(v-g*t, 0)

    def test_gait_step_units(self):
        self.assertAlmostEqual(gait(.7, 120)['speed_m_s'], 1.4)
        self.assertAlmostEqual(gait(.7, 120)['step_time_s'], .5)

    def test_wind_square_law(self):
        a = wind(3, .1, 1)['drag_force_n']
        self.assertAlmostEqual(wind(6, .1, 1)['drag_force_n'], 4*a)
        self.assertEqual(wind(0, .1, 1)['drag_force_n'], 0)

    def test_planted_foot(self):
        self.assertEqual(contact([[0,0,0,0],[.25,0,0,0]])['max_drift_m'], 0)
        r = contact([[0,0,0,0],[.25,.04,0,0],[.5,0,0,0]])
        self.assertAlmostEqual(r['max_drift_m'], .04)
        self.assertAlmostEqual(r['path_length_m'], .08)

    def test_invalid_units(self):
        for fn,args in [(jump,(0,)),(gait,(.7,0)),(wind,(-1,.1,1)),(jump,(math.inf,)),
                        (contact,([[0,0,0,0],[0,1,0,0]],)),(contact,([[0,0,0,0]],))]:
            with self.subTest(fn=fn.__name__), self.assertRaises(ValueError):
                fn(*args)
