"""Run inside a reviewed Blender process, e.g. blender -b --factory-startup -P this_file."""
import json
import bpy


def probe():
    # Do not persist preferences, install drivers or render anything.
    prefs = bpy.context.preferences.addons['cycles'].preferences
    original = prefs.compute_device_type
    result = []
    try:
        for backend in ('CUDA', 'OPTIX', 'HIP', 'ONEAPI', 'METAL'):
            try:
                prefs.compute_device_type = backend
                prefs.refresh_devices()
                result.append({'backend': backend, 'devices': [
                    {'id': d.id, 'name': d.name, 'type': d.type}
                    for d in prefs.devices if d.type == backend
                ]})
            except (TypeError, ValueError, RuntimeError):
                result.append({'backend': backend, 'devices': [], 'unavailable': True})
    finally:
        prefs.compute_device_type = original
    return {'blender': bpy.app.version_string, 'devices': result,
            'renderVerified': False}


print(json.dumps(probe()))
