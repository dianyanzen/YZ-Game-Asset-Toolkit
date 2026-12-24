"""SI reference calculations for game motion, not an engine simulation."""
import argparse
import json
import math


def positive(value, name, allow_zero=False):
    if not math.isfinite(value) or value < 0 or (not allow_zero and value == 0):
        raise ValueError(f'{name} must be finite and {"nonnegative" if allow_zero else "positive"}')
    return value


def jump(height, gravity=9.81):
    """Ideal jump: constant gravity, same-height landing, no drag."""
    h = positive(height, 'height')
    g = positive(gravity, 'gravity')
    v = math.sqrt(2 * g * h)
    return {'height_m': h, 'gravity_m_s2': g, 'launch_speed_m_s': v,
            'apex_time_s': v / g, 'flight_time_s': 2 * v / g}


def gait(step_length, cadence):
    """Average speed from step length, not stride length, and steps/minute."""
    length = positive(step_length, 'step length')
    rate = positive(cadence, 'cadence')
    return {'step_length_m': length, 'cadence_steps_min': rate,
            'step_time_s': 60 / rate, 'speed_m_s': length * rate / 60}


def wind(speed, area, drag_coefficient, density=1.225):
    """Steady drag magnitude; not a cloth, foliage, or fluid simulation."""
    v = positive(speed, 'relative speed', True)
    a = positive(area, 'projected area')
    cd = positive(drag_coefficient, 'drag coefficient', True)
    rho = positive(density, 'air density')
    return {'relative_speed_m_s': v, 'projected_area_m2': a,
            'drag_coefficient': cd, 'density_kg_m3': rho,
            'drag_force_n': 0.5 * rho * cd * a * v ** 2}


def contact(samples):
    """Maximum observed world-space foot drift during one planted interval."""
    if len(samples) < 2:
        raise ValueError('At least two planted samples required')
    for row in samples:
        if len(row) != 4 or not all(math.isfinite(x) for x in row):
            raise ValueError('Each sample must be finite: t, x, y, z')
    if any(b[0] <= a[0] for a, b in zip(samples, samples[1:])):
        raise ValueError('Sample times must strictly increase')
    points = [row[1:] for row in samples]
    return {'samples': len(samples), 'duration_s': samples[-1][0] - samples[0][0],
            'max_drift_m': max(math.dist(points[0], p) for p in points),
            'path_length_m': sum(math.dist(a, b) for a, b in zip(points, points[1:]))}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest='mode', required=True)
    j = sub.add_parser('jump')
    j.add_argument('height', type=float)
    j.add_argument('--gravity', type=float, default=9.81)
    g = sub.add_parser('gait')
    g.add_argument('step_length', type=float)
    g.add_argument('cadence', type=float)
    w = sub.add_parser('wind')
    w.add_argument('speed', type=float)
    w.add_argument('area', type=float)
    w.add_argument('drag_coefficient', type=float)
    w.add_argument('--density', type=float, default=1.225)
    c = sub.add_parser('contact')
    c.add_argument('samples_json', help='JSON array of [seconds,x_m,y_m,z_m] samples')
    args = vars(p.parse_args())
    mode = args.pop('mode')
    try:
        result = contact(json.loads(args['samples_json'])) if mode == 'contact' else {
            'jump': jump, 'gait': gait, 'wind': wind}[mode](**args)
        print(json.dumps(result, allow_nan=False))
    except (ValueError, TypeError, OverflowError) as exc:
        p.error(str(exc))


if __name__ == '__main__':
    main()
