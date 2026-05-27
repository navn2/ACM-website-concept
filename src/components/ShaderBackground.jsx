import { useEffect, useRef } from 'react'

export default function ShaderBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return

    const vsSource = `
      attribute vec4 aPosition;
      void main() {
        gl_Position = aPosition;
      }
    `

    const fsSource = `
      precision highp float;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;

      vec3 hash3(vec3 p) {
        p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
                 dot(p, vec3(269.5, 183.3, 246.1)),
                 dot(p, vec3(113.5, 271.9, 124.6)));
        return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
      }

      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(dot(hash3(i + vec3(0,0,0)), f - vec3(0,0,0)),
                           dot(hash3(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
                       mix(dot(hash3(i + vec3(0,1,0)), f - vec3(0,1,0)),
                           dot(hash3(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
                   mix(mix(dot(hash3(i + vec3(0,0,1)), f - vec3(0,0,1)),
                           dot(hash3(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
                       mix(dot(hash3(i + vec3(0,1,1)), f - vec3(0,1,1)),
                           dot(hash3(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);
      }

      float fbm(vec3 p) {
        float val = 0.0;
        float amp = 0.5;
        float freq = 1.0;
        for (int i = 0; i < 4; i++) {
          val += amp * noise(p * freq);
          amp *= 0.5;
          freq *= 2.0;
        }
        return val;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;
        vec2 mouse = uMouse / uResolution.xy;

        float t = uTime * 0.12;
        vec3 p = vec3(uv * 2.0, t);

        // Mouse influence
        float mouseDist = length(uv - mouse);
        float mouseInfluence = smoothstep(0.5, 0.0, mouseDist) * 0.3;

        float n = fbm(p + vec3(mouseInfluence));
        float n2 = fbm(p + vec3(n * 0.8, n * 0.6, t * 0.5));

        // Color zones: blue, violet, cyan
        vec3 colorBlue = vec3(0.05, 0.15, 0.55);
        vec3 colorViolet = vec3(0.22, 0.08, 0.45);
        vec3 colorDark = vec3(0.01, 0.01, 0.04);
        vec3 colorCyan = vec3(0.02, 0.15, 0.25);

        float blend1 = smoothstep(-0.2, 0.5, n2 + mouseInfluence * 0.5);
        float blend2 = smoothstep(0.0, 1.0, uv.y + n * 0.3);

        vec3 color = mix(colorDark, colorViolet, blend1 * 0.6);
        color = mix(color, colorBlue, (1.0 - blend1) * blend2 * 0.4);
        color = mix(color, colorCyan, (1.0 - blend2) * 0.15);

        // Glow spots
        float glow1 = exp(-length(uv - vec2(0.25, 0.3)) * 6.0) * 0.5;
        float glow2 = exp(-length(uv - vec2(0.75, 0.7)) * 8.0) * 0.3;
        color += vec3(0.05, 0.1, 0.4) * glow1;
        color += vec3(0.15, 0.05, 0.35) * glow2;

        // Mouse glow
        color += vec3(0.08, 0.05, 0.2) * mouseInfluence;

        // Vignette
        float vignette = 1.0 - smoothstep(0.3, 1.0, length(uv - 0.5) * 1.5);
        color *= vignette * 0.7 + 0.3;

        gl_FragColor = vec4(color, 1.0);
      }
    `

    function compileShader(type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      return shader
    }

    const program = gl.createProgram()
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vsSource))
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fsSource))
    gl.linkProgram(program)
    gl.useProgram(program)

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'uTime')
    const uRes = gl.getUniformLocation(program, 'uResolution')
    const uMouse = gl.getUniformLocation(program, 'uMouse')

    let mouseX = 0, mouseY = 0
    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = window.innerHeight - e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    let animId
    const startTime = performance.now()

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    function render() {
      const elapsed = (performance.now() - startTime) / 1000
      gl.uniform1f(uTime, elapsed)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform2f(uMouse, mouseX, mouseY)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      animId = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', resize)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0, opacity: 0.85 }}
    />
  )
}
