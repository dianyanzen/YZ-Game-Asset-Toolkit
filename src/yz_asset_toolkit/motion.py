"""SI reference calculations for game motion, not an engine simulation."""
import argparse
import json
import math


def finite(value, name):
    if type(value) not in (int, float):
        raise ValueError(f'{name} must be a finite number')
    try:
        number = float(value)
    except OverflowError as exc:
        raise ValueError(f'{name} must be a finite number') from exc
    if not math.isfinite(number):
        raise ValueError(f'{name} must be a finite number')
    return number


def positive(value, name, allow_zero=False):
    value = finite(value, name)
    if value < 0 or (not allow_zero and value == 0):
        raise ValueError(f'{name} must be {"nonnegative" if allow_zero else "positive"}')
    return value


def checked_result(values):
    for name, value in values.items():
        finite(value, name)
    return values


def jump(height, gravity=9.81):
    """Ideal jump: constant gravity, same-height landing, no drag."""
    h = positive(height, 'height')
    g = positive(gravity, 'gravity')
    v = math.sqrt(h) * math.sqrt(g) * math.sqrt(2)
    apex = v / g
    return checked_result({'height_m': h, 'gravity_m_s2': g, 'launch_speed_m_s': v,
                           'apex_time_s': apex, 'flight_time_s': 2 * apex})


def gait(step_length, cadence):
    """Average speed from step length, not stride length, and steps/minute."""
    length = positive(step_length, 'step length')
    rate = positive(cadence, 'cadence')
    return checked_result({'step_length_m': length, 'cadence_steps_min': rate,
                           'step_time_s': 60 / rate, 'speed_m_s': length * (rate / 60)})


def wind(speed, area, drag_coefficient, density=1.225):
    """Steady drag magnitude; not a cloth, foliage, or fluid simulation."""
    v = positive(speed, 'relative speed', True)
    a = positive(area, 'projected area')
    cd = positive(drag_coefficient, 'drag coefficient', True)
    rho = positive(density, 'air density')
    force = 0.0 if v == 0 or cd == 0 else 0.5 * rho * cd * a * v * v
    return checked_result({'relative_speed_m_s': v, 'projected_area_m2': a,
                           'drag_coefficient': cd, 'density_kg_m3': rho,
                           'drag_force_n': force})


def contact(samples):
    """Maximum observed world-space foot drift during one planted interval."""
    if not isinstance(samples, (list, tuple)) or len(samples) < 2:
        raise ValueError('At least two planted samples required')
    rows = []
    for row in samples:
        if not isinstance(row, (list, tuple)) or len(row) != 4:
            raise ValueError('Each sample must have four numbers: t, x, y, z')
        rows.append([finite(x, 'sample value') for x in row])
    if any(b[0] <= a[0] for a, b in zip(rows, rows[1:])):
        raise ValueError('Sample times must strictly increase')
    points = [row[1:] for row in rows]
    return checked_result({'samples': len(rows), 'duration_s': rows[-1][0] - rows[0][0],
                           'max_drift_m': max(math.dist(points[0], p) for p in points),
                           'path_length_m': sum(math.dist(a, b) for a, b in zip(points, points[1:]))})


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
