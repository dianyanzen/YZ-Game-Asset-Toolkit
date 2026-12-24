using System;
using UnityEngine;

namespace YZ.SpriteToolkit
{
    [Serializable] public class AtlasLayout
    {
        public string file, order;
        public int columns, rows;
    }
    [Serializable] public class Metadata
    {
        public int schema, width, height, frames, fps;
        public string id;
        public AtlasLayout atlas;
    }

    public static class YzSpriteSheet
    {
        // Creates runtime sprites only; does not change import settings or assets.
        // Caller owns returned Sprites and must destroy them when no longer needed.
        public static Sprite[] Slice(Texture2D texture, string json, float pixelsPerUnit = 100f)
        {
            if (texture == null || string.IsNullOrEmpty(json) || json.Length > 65536 ||
                !(pixelsPerUnit > 0f) || float.IsInfinity(pixelsPerUnit))
                throw new ArgumentException("Invalid atlas input");
            var m = JsonUtility.FromJson<Metadata>(json);
            if (m == null || m.schema != 1 || string.IsNullOrEmpty(m.id) ||
                !System.Text.RegularExpressions.Regex.IsMatch(m.id, @"\A[a-z0-9_-]{1,48}\z") ||
                m.width < 1 || m.width > 512 || m.height < 1 || m.height > 512 ||
                m.frames < 1 || m.frames > 64 || m.fps < 1 || m.fps > 60 ||
                m.atlas == null || m.atlas.file != "atlas.png" || m.atlas.order != "row-major" ||
                m.atlas.columns < 1 || m.atlas.columns > 8 || m.atlas.columns > m.frames ||
                m.atlas.rows != (m.frames + m.atlas.columns - 1) / m.atlas.columns ||
                texture.width != m.atlas.columns * m.width ||
                texture.height != m.atlas.rows * m.height)
                throw new ArgumentException("Atlas metadata or actual dimensions do not match");
            var output = new Sprite[m.frames];
            try
            {
                for (int i = 0; i < m.frames; i++)
                {
                    float x = (i % m.atlas.columns) * m.width;
                    float y = texture.height - ((i / m.atlas.columns) + 1) * m.height;
                    output[i] = Sprite.Create(texture, new Rect(x, y, m.width, m.height),
                        new Vector2(0.5f, 0.5f), pixelsPerUnit);
                    output[i].name = m.id + "_" + i;
                }
                return output;
            }
            catch
            {
                foreach (var sprite in output)
                    if (sprite != null) UnityEngine.Object.Destroy(sprite);
                throw;
            }
        }
    }
}
