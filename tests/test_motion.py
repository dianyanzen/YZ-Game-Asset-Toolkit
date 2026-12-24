import json
import math
import subprocess
import sys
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


    def test_non_numeric_and_overflow_inputs(self):
        for fn,args in [(jump,(True,)),(gait,(.7,False)),(wind,(3,.1,True)),
                        (contact,([[0,False,0,0],[1,0,0,0]],)),
                        (contact,([[0,0,0,0],'abcd'],)),(jump,('1',)),
                        (gait,(10**400,120)),(contact,({'a':0,'b':1},))]:
            with self.subTest(fn=fn.__name__), self.assertRaises(ValueError):
                fn(*args)

    def test_nonfinite_derived_values_rejected(self):
        for fn,args in [(jump,(1.7e308,1.7e308)),(gait,(1e308,120)),
                        (wind,(1e308,.1,1)),
                        (contact,([[0,0,0,0],[1,1e308,0,0],[2,-1e308,0,0]],)),
                        (contact,([[-1e308,0,0,0],[1e308,0,0,0]],))]:
            with self.subTest(fn=fn.__name__), self.assertRaises(ValueError):
                fn(*args)

    def test_representable_large_references_remain_finite(self):
        self.assertTrue(math.isfinite(jump(1e308)['launch_speed_m_s']))
        self.assertTrue(math.isfinite(gait(1e308,2)['speed_m_s']))
        self.assertEqual(wind(1e308,1,0)['drag_force_n'],0)

    def test_module_cli_actual_exit(self):
        command=[sys.executable,'-m','yz_asset_toolkit.motion']
        success=subprocess.run(command+['gait','.7','120'],capture_output=True,text=True,check=False,timeout=15)
        self.assertEqual(success.returncode,0,success.stderr)
        self.assertAlmostEqual(json.loads(success.stdout)['speed_m_s'],1.4)
        for args in (['gait','1e308','120'],['contact','[[0,true,0,0],[1,0,0,0]]']):
            with self.subTest(args=args):
                error=subprocess.run(command+args,capture_output=True,text=True,check=False,timeout=15)
                self.assertEqual(error.returncode,2,error.stderr)
                self.assertIn('finite number',error.stderr)
                self.assertNotIn('Traceback',error.stderr)
