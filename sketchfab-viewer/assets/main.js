import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react.js";
import { a as Play, c as ExternalLink, d as Check, i as RotateCcw, l as ChevronUp, n as Upload, o as Pause, r as Sun, s as Moon, t as unzip, u as ChevronDown } from "./vendor-libs.js";
import { $ as SkinnedMesh, A as Euler, B as MeshBasicMaterial, C as BufferGeometry, E as CylinderGeometry, F as LatheGeometry, G as PlaneGeometry, H as MeshStandardMaterial, I as Line, J as RepeatWrapping, K as Quaternion, L as LineBasicMaterial, M as GridHelper, N as Group, O as DirectionalLight, P as HemisphereLight, Q as Shape, R as LoadingManager, S as BufferAttribute, T as Color, U as OctahedronGeometry, V as MeshPhysicalMaterial, W as PerspectiveCamera, X as Scene, Y as SRGBColorSpace, Z as ShadowMaterial, _ as PMREMGenerator, a as STLLoader, b as AnimationMixer, c as FBXLoader, d as LineSegments2, et as TorusGeometry, f as LineMaterial, g as OrbitControls, h as RoomEnvironment, i as PLYLoader, j as ExtrudeGeometry, k as EdgesGeometry, l as DRACOLoader, m as AnaglyphEffect, n as ColladaLoader, nt as Vector3, o as MTLLoader, p as LineSegmentsGeometry, q as QuaternionKeyframeTrack, r as TGALoader, rt as VectorKeyframeTrack, s as OBJLoader, t as DDSLoader, tt as Vector2, u as GLTFLoader, v as WebGLRenderer, w as CanvasTexture, x as Box3, y as AnimationClip, z as Mesh } from "./vendor-three.js";
// src/types/viewer.ts
var import_react = require_react();
var import_client = require_client();
var DEFAULT_VIEWER_SETTINGS = {
	overlayMode: "none",
	linesOnly: false,
	wireframeDensity: 1,
	contourDensity: 24,
	contourAxis: "auto",
	contourTiltPitch: 25,
	contourTiltAzimuth: 0,
	lineThickness: 1.2,
	lineColor: "#2196f3",
	colorMode: "original",
	materialColor: "#e2e8f0",
	alpha: 1,
	anaglyphEnabled: false,
	anaglyphEyeSep: .1,
	normalColorMode: "off",
	overridePbr: false,
	roughness: .35,
	metalness: .2,
	envIntensity: .65,
	clearcoat: 0,
	flatRender: false,
	lightAzimuth: 42,
	lightElevation: 45,
	lightIntensity: 1.15,
	ambientIntensity: .4,
	lightColor: "#fff5ea",
	showLightGizmo: true,
	castFloorShadow: true,
	uiTheme: "dark",
	background: "obsidian",
	showGrid: true,
	autoRotate: false,
	upAxis: "y+",
	hideBackdrop: true
};
// src/utils/viewerSettings.ts
var UI_THEME_STORAGE_KEY = "prismmesh_ui_theme";
var BACKGROUND_STORAGE_KEY = "prismmesh_ui_bg";
var VALID_BACKGROUNDS = /* @__PURE__ */ new Set([
	"obsidian",
	"graphite",
	"studio",
	"blueprint"
]);
function resolveStorage(storage) {
	return storage !== void 0 ? storage : typeof window !== "undefined" ? window.localStorage : null;
}
function loadSavedUiTheme(storage) {
	try {
		return resolveStorage(storage)?.getItem("prismmesh_ui_theme") === "light" ? "light" : "dark";
	} catch {
		return "dark";
	}
}
function saveUiTheme(theme, storage) {
	try {
		resolveStorage(storage)?.setItem(UI_THEME_STORAGE_KEY, theme);
	} catch {}
}
function loadSavedBackground(storage) {
	try {
		const raw = resolveStorage(storage)?.getItem(BACKGROUND_STORAGE_KEY);
		return raw && VALID_BACKGROUNDS.has(raw) ? raw : null;
	} catch {
		return null;
	}
}
function saveBackground(bg, storage) {
	try {
		resolveStorage(storage)?.setItem(BACKGROUND_STORAGE_KEY, bg);
	} catch {}
}
function createInitialViewerSettings(storage) {
	const uiTheme = loadSavedUiTheme(storage);
	const savedBg = loadSavedBackground(storage);
	return {
		...DEFAULT_VIEWER_SETTINGS,
		uiTheme,
		background: savedBg ?? (uiTheme === "light" ? "studio" : "obsidian")
	};
}
function resetViewerSettingsPreservingTheme(current) {
	return {
		...DEFAULT_VIEWER_SETTINGS,
		uiTheme: current.uiTheme,
		background: current.uiTheme === "light" ? "studio" : "obsidian"
	};
}
// src/utils/zipModelResolver.ts
var FORMAT_PRIORITY = {
	glb: 1,
	gltf: 2,
	fbx: 3,
	dae: 4,
	obj: 5,
	ply: 6,
	stl: 7
};
var MIME_BY_EXT = {
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	webp: "image/webp",
	gif: "image/gif",
	bmp: "image/bmp",
	svg: "image/svg+xml",
	tga: "image/x-targa",
	dds: "image/vnd-ms.dds",
	ktx2: "image/ktx2",
	bin: "application/octet-stream",
	glb: "model/gltf-binary",
	gltf: "model/gltf+json",
	mtl: "text/plain",
	obj: "text/plain",
	fbx: "application/octet-stream",
	dae: "model/vnd.collada+xml",
	stl: "model/stl",
	ply: "application/octet-stream"
};
function normalizeArchivePath(rawPath) {
	const withoutLeading = rawPath.replace(/\\/g, "/").trim().replace(/^(\.\/)+/, "").replace(/^\/+/, "");
	const parts = [];
	for (const segment of withoutLeading.split("/")) {
		if (!segment || segment === ".") continue;
		if (segment === "..") {
			if (parts.length > 0) parts.pop();
		} else parts.push(segment);
	}
	return parts.join("/");
}
function isIgnoredArchiveEntry(rawPath) {
	const trimmed = rawPath.replace(/\\/g, "/").trim();
	if (!trimmed || trimmed.endsWith("/")) return true;
	const normalized = normalizeArchivePath(trimmed);
	if (!normalized) return true;
	const segments = normalized.split("/");
	if (segments.some((s) => s === "__MACOSX" || s.startsWith("._"))) return true;
	const base = segments[segments.length - 1];
	if (base === ".DS_Store" || base === "Thumbs.db") return true;
	return false;
}
function getExtension(filename) {
	const clean = filename.split("?")[0].split("#")[0];
	const dot = clean.lastIndexOf(".");
	if (dot < 0 || dot === clean.length - 1) return "";
	return clean.slice(dot + 1).toLowerCase();
}
function getMimeTypeForFile(filename) {
	return MIME_BY_EXT[getExtension(filename)] ?? "application/octet-stream";
}
function findCandidateModels(entryPaths) {
	const candidates = [];
	for (const rawPath of entryPaths) {
		if (isIgnoredArchiveEntry(rawPath)) continue;
		const normalized = normalizeArchivePath(rawPath);
		const ext = getExtension(normalized);
		if (ext in FORMAT_PRIORITY) {
			const format = ext;
			candidates.push({
				path: normalized,
				format,
				priority: FORMAT_PRIORITY[format]
			});
		}
	}
	candidates.sort((a, b) => {
		if (a.priority !== b.priority) return a.priority - b.priority;
		const depthA = a.path.split("/").length;
		const depthB = b.path.split("/").length;
		if (depthA !== depthB) return depthA - depthB;
		return a.path.localeCompare(b.path);
	});
	return candidates;
}
function unwrapBlobBaseUrl(url) {
	if (!url.startsWith("blob:")) return url;
	const withoutOrigin = url.replace(/^blob:https?:\/\/[^/]+\//i, "");
	if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(withoutOrigin)) return url;
	return withoutOrigin;
}
function resolveArchiveAssetPath(requestedUri, modelBaseDir, availablePaths) {
	if (!requestedUri) return null;
	const unwrapped = unwrapBlobBaseUrl(requestedUri);
	if (/^(data:|blob:|https?:)/i.test(unwrapped)) return null;
	let decoded = unwrapped;
	try {
		decoded = decodeURIComponent(unwrapped);
	} catch {
		decoded = unwrapped;
	}
	const cleanRequested = decoded.split("?")[0].split("#")[0];
	const normalizedReq = normalizeArchivePath(cleanRequested);
	const normalizedBase = normalizeArchivePath(modelBaseDir);
	const joined = normalizedBase ? normalizeArchivePath(`${normalizedBase}/${cleanRequested}`) : normalizedReq;
	const normalizedSet = /* @__PURE__ */ new Map();
	const lowerSet = /* @__PURE__ */ new Map();
	const basenameMap = /* @__PURE__ */ new Map();
	for (const p of availablePaths) {
		if (isIgnoredArchiveEntry(p)) continue;
		const norm = normalizeArchivePath(p);
		normalizedSet.set(norm, norm);
		lowerSet.set(norm.toLowerCase(), norm);
		const baseLower = (norm.split("/").pop() ?? norm).toLowerCase();
		if (!basenameMap.has(baseLower)) basenameMap.set(baseLower, norm);
	}
	if (normalizedSet.has(joined)) return normalizedSet.get(joined);
	if (normalizedSet.has(normalizedReq)) return normalizedSet.get(normalizedReq);
	if (lowerSet.has(joined.toLowerCase())) return lowerSet.get(joined.toLowerCase());
	if (lowerSet.has(normalizedReq.toLowerCase())) return lowerSet.get(normalizedReq.toLowerCase());
	const reqBase = (normalizedReq.split("/").pop() ?? normalizedReq).toLowerCase();
	if (basenameMap.has(reqBase)) return basenameMap.get(reqBase);
	return null;
}
function computeSphericalLightPosition(azimuthDeg, elevationDeg, distance) {
	const az = azimuthDeg * Math.PI / 180;
	const el = Math.max(-89, Math.min(89, elevationDeg)) * Math.PI / 180;
	const cosEl = Math.cos(el);
	return {
		x: distance * cosEl * Math.sin(az),
		y: distance * Math.sin(el),
		z: distance * cosEl * Math.cos(az)
	};
}
function computeNormalizedBoundsTransform(size, center, targetSpan = 2.4) {
	const maxDim = Math.max(size.x, size.y, size.z);
	const scale = maxDim > 1e-6 ? targetSpan / maxDim : 1;
	return {
		scale,
		offset: {
			x: -center.x * scale || 0,
			y: -(center.y - size.y * .5) * scale || 0,
			z: -center.z * scale || 0
		}
	};
}
function wireframeDensityToThresholdAngle(density) {
	return (1 - Math.max(.05, Math.min(1, density))) * 47.3684;
}
function findNonAlphaSiblingPath(textureNameOrUri, availablePaths) {
	if (!textureNameOrUri) return null;
	const normalized = normalizeArchivePath(textureNameOrUri.split("?")[0].split("#")[0]);
	const match = (normalized.split("/").pop() ?? normalized).toLowerCase().match(/^(.+)_alpha(\.[a-z0-9]+)$/i);
	if (!match) return null;
	const cleanTargetBase = `${match[1]}${match[2]}`.toLowerCase();
	let fallbackMatch = null;
	for (const p of availablePaths) {
		if (isIgnoredArchiveEntry(p)) continue;
		const normP = normalizeArchivePath(p);
		if ((normP.split("/").pop() ?? normP).toLowerCase() === cleanTargetBase) {
			if (normP.toLowerCase().replace("_alpha", "") === normalized.toLowerCase().replace("_alpha", "")) return normP;
			if (!fallbackMatch) fallbackMatch = normP;
		}
	}
	return fallbackMatch;
}
function detectEnclosingBackdropIndices(meshes) {
	const result = /* @__PURE__ */ new Set();
	if (meshes.length < 6) return result;
	const sortedDiags = meshes.map((m) => m.diag).sort((a, b) => a - b);
	const p60 = sortedDiags[Math.floor(sortedDiags.length * .6)];
	if (p60 <= 1e-6) return result;
	const hasSketchfabStage = meshes.some((m) => {
		const lower = (m.name ?? "").toLowerCase();
		return lower.includes("ads-diamond") || lower.includes("ads-floor");
	});
	for (const m of meshes) {
		const lowerName = (m.name ?? "").toLowerCase();
		const isNamedSkyOrAds = lowerName.includes("ads-diamond") || lowerName.includes("ads-floor") || lowerName.includes("skybox") || lowerName.includes("skydome") || lowerName.includes("paper-wall") || hasSketchfabStage && /^paper(\.\d+)?$/.test(lowerName);
		if (m.diag > p60 * 5.5 || isNamedSkyOrAds) result.add(m.index);
	}
	return result;
}
function computeTiltedContourDirection(pitchDeg, azimuthDeg) {
	const pitch = Math.max(-90, Math.min(90, pitchDeg)) * Math.PI / 180;
	const az = azimuthDeg * Math.PI / 180;
	const sinP = Math.sin(pitch);
	const cosP = Math.cos(pitch);
	const x = sinP * Math.sin(az);
	const y = cosP;
	const z = sinP * Math.cos(az);
	const len = Math.hypot(x, y, z) || 1;
	return [
		x / len || 0,
		y / len || 0,
		z / len || 0
	];
}
function computePrincipalAxis(positions) {
	const totalVerts = Math.floor(positions.length / 3);
	if (totalVerts < 3) return [
		0,
		1,
		0
	];
	const step = Math.max(1, Math.floor(totalVerts / 720));
	let count = 0;
	let mx = 0;
	let my = 0;
	let mz = 0;
	for (let i = 0; i < totalVerts; i += step) {
		mx += positions[i * 3];
		my += positions[i * 3 + 1];
		mz += positions[i * 3 + 2];
		count++;
	}
	if (count < 3) return [
		0,
		1,
		0
	];
	mx /= count;
	my /= count;
	mz /= count;
	let cxx = 0;
	let cyy = 0;
	let czz = 0;
	let cxy = 0;
	let cxz = 0;
	let cyz = 0;
	for (let i = 0; i < totalVerts; i += step) {
		const dx = positions[i * 3] - mx;
		const dy = positions[i * 3 + 1] - my;
		const dz = positions[i * 3 + 2] - mz;
		cxx += dx * dx;
		cyy += dy * dy;
		czz += dz * dz;
		cxy += dx * dy;
		cxz += dx * dz;
		cyz += dy * dz;
	}
	const A = [
		[
			cxx,
			cxy,
			cxz
		],
		[
			cxy,
			cyy,
			cyz
		],
		[
			cxz,
			cyz,
			czz
		]
	];
	const V = [
		[
			1,
			0,
			0
		],
		[
			0,
			1,
			0
		],
		[
			0,
			0,
			1
		]
	];
	for (let iter = 0; iter < 18; iter++) {
		let p = 0;
		let q = 1;
		let maxVal = Math.abs(A[0][1]);
		if (Math.abs(A[0][2]) > maxVal) {
			maxVal = Math.abs(A[0][2]);
			p = 0;
			q = 2;
		}
		if (Math.abs(A[1][2]) > maxVal) {
			maxVal = Math.abs(A[1][2]);
			p = 1;
			q = 2;
		}
		if (maxVal < 1e-10) break;
		const app = A[p][p];
		const aqq = A[q][q];
		const apq = A[p][q];
		const tau = (aqq - app) / (2 * apq);
		const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
		const c = 1 / Math.sqrt(1 + t * t);
		const s = t * c;
		A[p][p] = app - t * apq;
		A[q][q] = aqq + t * apq;
		A[p][q] = 0;
		A[q][p] = 0;
		for (let r = 0; r < 3; r++) {
			if (r !== p && r !== q) {
				const arp = A[r][p];
				const arq = A[r][q];
				A[r][p] = c * arp - s * arq;
				A[p][r] = A[r][p];
				A[r][q] = s * arp + c * arq;
				A[q][r] = A[r][q];
			}
			const vrp = V[r][p];
			const vrq = V[r][q];
			V[r][p] = c * vrp - s * vrq;
			V[r][q] = s * vrp + c * vrq;
		}
	}
	const evals = [
		A[0][0],
		A[1][1],
		A[2][2]
	];
	let bestIdx = 0;
	if (evals[1] > evals[bestIdx]) bestIdx = 1;
	if (evals[2] > evals[bestIdx]) bestIdx = 2;
	const minEval = Math.min(evals[0], evals[1], evals[2]);
	const maxEval = evals[bestIdx];
	if (maxEval <= 1e-10 || (maxEval - minEval) / maxEval < .05) return [
		0,
		1,
		0
	];
	let vx = V[0][bestIdx];
	let vy = V[1][bestIdx];
	let vz = V[2][bestIdx];
	const len = Math.hypot(vx, vy, vz) || 1;
	vx /= len;
	vy /= len;
	vz /= len;
	if (vy < -1e-4 || Math.abs(vy) <= 1e-4 && (vz < -1e-4 || Math.abs(vz) <= 1e-4 && vx < 0)) {
		vx = -vx;
		vy = -vy;
		vz = -vz;
	}
	return [
		vx || 0,
		vy || 0,
		vz || 0
	];
}
function shouldRepairLumaCorruptedAlpha(stats) {
	if (stats.lumaCorrelatedFraction < .5) return false;
	const visibleFraction = stats.opaqueFraction + stats.midFraction;
	if (visibleFraction <= 1e-6) return false;
	if (stats.midFraction / visibleFraction <= .35) return false;
	return stats.midFraction > .08 || stats.midFraction > .01 && stats.opaqueFraction < .01;
}
function classifyMaterialAlphaMode(stats) {
	if (stats.zeroFraction < .005 && stats.midFraction < .03) return "opaque";
	const visibleFraction = stats.opaqueFraction + stats.midFraction;
	const softRatio = visibleFraction > 1e-6 ? stats.midFraction / visibleFraction : 0;
	if (stats.opaqueFraction + stats.zeroFraction >= .78 && stats.midFraction <= .22 && softRatio < .08) return "cutout";
	return "blend";
}
function getOverlayDecalRenderOrder(materialOrMeshName) {
	const lower = (materialOrMeshName || "").toLowerCase();
	if (/eyehighlight|eye_highlight|cornea/.test(lower)) return 4;
	if (/eyebrow|facebrow|eyelash|eyeline/.test(lower)) return 3;
	if (/eyeiris|\biris\b|pupil/.test(lower)) return 2;
	return 0;
}
/**
* Computes a single scalar sortKey per transparent draw item so that
* WebGLRenderer's transparentSort comparator `(bKey - aKey)` is 100%
* strictly transitive across all items and smooth during camera orbiting.
* Only genuinely concentric items (3D world centers within `clusterRadius`)
* share a cluster depth and resolve ties by shell size & decal renderOrder.
*/
function computeTransparentSortKeys(items, clusterRadius = .06) {
	const n = items.length;
	if (n === 0) return [];
	const rSq = clusterRadius * clusterRadius;
	const clusterIds = new Int32Array(n).fill(-1);
	const clusterDepthSum = [];
	const clusterCount = [];
	for (let i = 0; i < n; i++) {
		if (clusterIds[i] !== -1) continue;
		const cid = clusterDepthSum.length;
		clusterIds[i] = cid;
		let sum = items[i].depth;
		let count = 1;
		const queue = [i];
		for (let head = 0; head < queue.length; head++) {
			const [cx, cy, cz] = items[queue[head]].worldPos;
			for (let j = 0; j < n; j++) {
				if (clusterIds[j] !== -1) continue;
				const [jx, jy, jz] = items[j].worldPos;
				const dx = cx - jx;
				const dy = cy - jy;
				const dz = cz - jz;
				if (dx * dx + dy * dy + dz * dz <= rSq) {
					clusterIds[j] = cid;
					sum += items[j].depth;
					count += 1;
					queue.push(j);
				}
			}
		}
		clusterDepthSum.push(sum);
		clusterCount.push(count);
	}
	const keys = new Array(n);
	for (let i = 0; i < n; i++) {
		const cid = clusterIds[i];
		const clusterDepth = clusterDepthSum[cid] / clusterCount[cid];
		const item = items[i];
		const shellOffset = item.pass === "back" ? item.diag * .1 : -item.diag * .1;
		const decalOffset = -item.origRenderOrder * .001;
		keys[i] = clusterDepth * 1e4 + shellOffset + decalOffset;
	}
	return keys;
}
// src/engine/proceduralDemo.ts
function createDialTexture(maxAnisotropy) {
	const canvas = document.createElement("canvas");
	canvas.width = 512;
	canvas.height = 512;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = "#1b2230";
	ctx.fillRect(0, 0, 512, 512);
	for (let r = 240; r > 20; r -= 6) {
		ctx.strokeStyle = r % 24 === 0 ? "rgba(148, 163, 184, 0.25)" : "rgba(255, 255, 255, 0.05)";
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.arc(256, 256, r, 0, Math.PI * 2);
		ctx.stroke();
	}
	for (let i = 0; i < 72; i++) {
		const angle = i / 72 * Math.PI * 2;
		const isMajor = i % 6 === 0;
		const r0 = isMajor ? 196 : 212;
		const r1 = 232;
		ctx.strokeStyle = isMajor ? "#f59e0b" : "#94a3b8";
		ctx.lineWidth = isMajor ? 3 : 1.5;
		ctx.beginPath();
		ctx.moveTo(256 + Math.cos(angle) * r0, 256 + Math.sin(angle) * r0);
		ctx.lineTo(256 + Math.cos(angle) * r1, 256 + Math.sin(angle) * r1);
		ctx.stroke();
	}
	ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(256, 20);
	ctx.lineTo(256, 492);
	ctx.moveTo(20, 256);
	ctx.lineTo(492, 256);
	ctx.stroke();
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.anisotropy = maxAnisotropy;
	texture.needsUpdate = true;
	return texture;
}
function createBrushedMetalTexture(maxAnisotropy) {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = "#808080";
	ctx.fillRect(0, 0, 256, 256);
	for (let y = 0; y < 256; y += 2) {
		const shade = 110 + Math.floor((Math.sin(y * .7) + 1) * .5 * 35);
		ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
		ctx.fillRect(0, y, 256, 1);
	}
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = "";
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.repeat.set(3, 3);
	texture.anisotropy = maxAnisotropy;
	texture.needsUpdate = true;
	return texture;
}
function createFacetedCrystalTexture(maxAnisotropy) {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	const grad = ctx.createLinearGradient(0, 0, 256, 256);
	grad.addColorStop(0, "#0ea5e9");
	grad.addColorStop(.5, "#38bdf8");
	grad.addColorStop(1, "#1e3a8a");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, 256, 256);
	ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
	ctx.lineWidth = 2;
	for (let i = -256; i < 512; i += 32) {
		ctx.beginPath();
		ctx.moveTo(i, 0);
		ctx.lineTo(i + 256, 256);
		ctx.stroke();
	}
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.anisotropy = maxAnisotropy;
	texture.needsUpdate = true;
	return texture;
}
function createProceduralDemoModel(maxAnisotropy) {
	const root = new Group();
	root.name = "KineticAstrolabe";
	const dialMap = createDialTexture(maxAnisotropy);
	const bumpMap = createBrushedMetalTexture(maxAnisotropy);
	const crystalMap = createFacetedCrystalTexture(maxAnisotropy);
	const darkSlateMat = new MeshStandardMaterial({
		color: 0xffffff,
		map: dialMap,
		bumpMap,
		bumpScale: .008,
		roughness: .55,
		metalness: .35
	});
	const brushedBrassMat = new MeshStandardMaterial({
		color: 0xd9a441,
		bumpMap,
		bumpScale: .006,
		roughness: .24,
		metalness: .88
	});
	const titaniumMat = new MeshStandardMaterial({
		color: 0xcbd5e1,
		bumpMap,
		bumpScale: .005,
		roughness: .32,
		metalness: .78
	});
	const ceramicTrimMat = new MeshStandardMaterial({
		color: 3359061,
		roughness: .72,
		metalness: .1
	});
	const prismCoreMat = new MeshPhysicalMaterial({
		color: 0xffffff,
		map: crystalMap,
		roughness: .12,
		metalness: .15,
		clearcoat: 1,
		clearcoatRoughness: .08
	});
	const baseProfile = [
		new Vector2(0, 0),
		new Vector2(.82, 0),
		new Vector2(.82, .08),
		new Vector2(.72, .14),
		new Vector2(.68, .18),
		new Vector2(.32, .24),
		new Vector2(.26, .34),
		new Vector2(0, .34)
	];
	const baseGeo = new LatheGeometry(baseProfile, 48);
	const baseMesh = new Mesh(baseGeo, darkSlateMat);
	baseMesh.name = "PedestalBase";
	baseMesh.castShadow = true;
	baseMesh.receiveShadow = true;
	root.add(baseMesh);
	const dialPlateGeo = new CylinderGeometry(.76, .76, .03, 48);
	const dialPlate = new Mesh(dialPlateGeo, darkSlateMat);
	dialPlate.position.y = .16;
	dialPlate.name = "CalibrationDial";
	dialPlate.castShadow = true;
	dialPlate.receiveShadow = true;
	root.add(dialPlate);
	const yokeGroup = new Group();
	yokeGroup.name = "CradleYoke";
	const armShape = new Shape();
	armShape.moveTo(-.075, 0);
	armShape.lineTo(.075, 0);
	armShape.lineTo(.055, 1.18);
	armShape.lineTo(-.055, 1.18);
	armShape.closePath();
	const armGeo = new ExtrudeGeometry(armShape, {
		depth: .09,
		bevelEnabled: true,
		bevelSegments: 2,
		steps: 1,
		bevelSize: .015,
		bevelThickness: .015
	});
	armGeo.center();
	const leftArm = new Mesh(armGeo, ceramicTrimMat);
	leftArm.position.set(-.88, .78, 0);
	leftArm.rotation.z = -.15;
	leftArm.castShadow = true;
	yokeGroup.add(leftArm);
	const rightArm = new Mesh(armGeo, ceramicTrimMat);
	rightArm.position.set(.88, .78, 0);
	rightArm.rotation.z = .15;
	rightArm.castShadow = true;
	yokeGroup.add(rightArm);
	const crossBar = new Mesh(new CylinderGeometry(.065, .065, 1.72, 24), titaniumMat);
	crossBar.rotation.z = Math.PI / 2;
	crossBar.position.y = .24;
	crossBar.castShadow = true;
	yokeGroup.add(crossBar);
	const trunnionGeo = new CylinderGeometry(.045, .045, .22, 16);
	const leftTrunnion = new Mesh(trunnionGeo, brushedBrassMat);
	leftTrunnion.rotation.z = Math.PI / 2;
	leftTrunnion.position.set(-.91, 1.32, 0);
	yokeGroup.add(leftTrunnion);
	const rightTrunnion = new Mesh(trunnionGeo, brushedBrassMat);
	rightTrunnion.rotation.z = Math.PI / 2;
	rightTrunnion.position.set(.91, 1.32, 0);
	yokeGroup.add(rightTrunnion);
	root.add(yokeGroup);
	const outerRingGroup = new Group();
	outerRingGroup.name = "OuterGimbal";
	outerRingGroup.position.set(0, 1.32, 0);
	const outerTorus = new Mesh(new TorusGeometry(.84, .055, 20, 64), brushedBrassMat);
	outerTorus.castShadow = true;
	outerRingGroup.add(outerTorus);
	const pinGeo = new CylinderGeometry(.025, .035, .14, 12);
	for (let i = 0; i < 8; i++) {
		const angle = i / 8 * Math.PI * 2;
		const pin = new Mesh(pinGeo, titaniumMat);
		pin.position.set(Math.cos(angle) * .84, Math.sin(angle) * .84, 0);
		pin.rotation.z = angle - Math.PI / 2;
		outerRingGroup.add(pin);
	}
	root.add(outerRingGroup);
	const midRingGroup = new Group();
	midRingGroup.name = "MiddleGimbal";
	outerRingGroup.add(midRingGroup);
	const midTorus = new Mesh(new TorusGeometry(.64, .045, 20, 56), titaniumMat);
	midTorus.rotation.x = Math.PI / 2;
	midTorus.castShadow = true;
	midRingGroup.add(midTorus);
	const innerRingGroup = new Group();
	innerRingGroup.name = "InnerGimbal";
	midRingGroup.add(innerRingGroup);
	const innerTorus = new Mesh(new TorusGeometry(.46, .032, 16, 48), brushedBrassMat);
	innerTorus.rotation.y = Math.PI / 2;
	innerTorus.castShadow = true;
	innerRingGroup.add(innerTorus);
	const coreGroup = new Group();
	coreGroup.name = "PrismCore";
	innerRingGroup.add(coreGroup);
	const coreOcta = new Mesh(new OctahedronGeometry(.28, 1), prismCoreMat);
	coreOcta.castShadow = true;
	coreGroup.add(coreOcta);
	const collarGeo = new TorusGeometry(.31, .018, 12, 36);
	const collar = new Mesh(collarGeo, brushedBrassMat);
	collar.rotation.x = Math.PI / 2;
	coreGroup.add(collar);
	const times = [
		0,
		1.5,
		3,
		4.5,
		6
	];
	const makeSpinQuatValues = (axis, cycles) => {
		const out = [];
		const q = new Quaternion();
		for (let i = 0; i < times.length; i++) {
			const frac = times[i] / 6;
			q.setFromAxisAngle(axis, frac * Math.PI * 2 * cycles);
			out.push(q.x, q.y, q.z, q.w);
		}
		return out;
	};
	const outerTrack = new QuaternionKeyframeTrack("OuterGimbal.quaternion", times, makeSpinQuatValues(new Vector3(0, 1, 0), 1));
	const midTrack = new QuaternionKeyframeTrack("MiddleGimbal.quaternion", times, makeSpinQuatValues(new Vector3(1, .25, 0).normalize(), 1));
	const innerTrack = new QuaternionKeyframeTrack("InnerGimbal.quaternion", times, makeSpinQuatValues(new Vector3(0, .35, 1).normalize(), 2));
	const coreSpinTrack = new QuaternionKeyframeTrack("PrismCore.quaternion", times, makeSpinQuatValues(new Vector3(0, 1, 0), -2));
	const coreBobTrack = new VectorKeyframeTrack("PrismCore.position", times, [
		0,
		0,
		0,
		0,
		.05,
		0,
		0,
		0,
		0,
		0,
		-.05,
		0,
		0,
		0,
		0
	]);
	return {
		root,
		animations: [new AnimationClip("Orbital Resonance", 6, [
			outerTrack,
			midTrack,
			innerTrack,
			coreSpinTrack,
			coreBobTrack
		]), new AnimationClip("Calibration Sweep", 4, [new QuaternionKeyframeTrack("OuterGimbal.quaternion", [
			0,
			2,
			4
		], [
			0,
			0,
			0,
			1,
			...new Quaternion().setFromEuler(new Euler(.35, Math.PI, 0)).toArray(),
			0,
			0,
			0,
			1
		]), new QuaternionKeyframeTrack("MiddleGimbal.quaternion", [
			0,
			2,
			4
		], [
			0,
			0,
			0,
			1,
			...new Quaternion().setFromEuler(new Euler(-.4, 0, Math.PI * .5)).toArray(),
			0,
			0,
			0,
			1
		])])],
		textureCount: 3
	};
}
// src/engine/shaderMaterials.ts
function computeDominantBoneIndex(geometry) {
	const skinIndex = geometry.attributes.skinIndex;
	const skinWeight = geometry.attributes.skinWeight;
	if (!skinIndex || !skinWeight) return -1;
	const count = Math.min(skinIndex.count, skinWeight.count);
	if (count === 0) return -1;
	const totals = /* @__PURE__ */ new Map();
	const step = Math.max(1, Math.floor(count / 800));
	for (let i = 0; i < count; i += step) {
		const idxArr = [
			skinIndex.getX(i),
			skinIndex.getY(i),
			skinIndex.getZ(i),
			skinIndex.getW(i)
		];
		const wArr = [
			skinWeight.getX(i),
			skinWeight.getY(i),
			skinWeight.getZ(i),
			skinWeight.getW(i)
		];
		for (let k = 0; k < 4; k++) {
			const w = wArr[k];
			if (w > 0) {
				const b = Math.round(idxArr[k]);
				totals.set(b, (totals.get(b) ?? 0) + w);
			}
		}
	}
	let bestBone = -1;
	let bestWeight = 0;
	totals.forEach((weight, boneIdx) => {
		if (weight > bestWeight) {
			bestWeight = weight;
			bestBone = boneIdx;
		}
	});
	return bestBone;
}
function buildBarycentricWireGeometry(srcGeom) {
	const nonIndexed = srcGeom.index ? srcGeom.toNonIndexed() : srcGeom.clone();
	const posAttr = nonIndexed.attributes.position;
	const count = posAttr ? posAttr.count : 0;
	const bary = new Float32Array(count * 3);
	for (let i = 0; i < count; i += 3) {
		bary[i * 3 + 0] = 1;
		bary[i * 3 + 1] = 0;
		bary[i * 3 + 2] = 0;
		if (i + 1 < count) {
			bary[(i + 1) * 3 + 0] = 0;
			bary[(i + 1) * 3 + 1] = 1;
			bary[(i + 1) * 3 + 2] = 0;
		}
		if (i + 2 < count) {
			bary[(i + 2) * 3 + 0] = 0;
			bary[(i + 2) * 3 + 1] = 0;
			bary[(i + 2) * 3 + 2] = 1;
		}
	}
	nonIndexed.setAttribute("aBary", new BufferAttribute(bary, 3));
	return nonIndexed;
}
var ModelVisualController = class {
	constructor() {
		this.entries = [];
		this.currentDensity = -1;
		this.viewportWidth = 1280;
		this.viewportHeight = 720;
		this.skinnedWireUniform = { value: 1.2 };
		this._sortForward = new Vector3();
		this._sortCamPos = new Vector3();
		this._sortCenter = new Vector3();
		this._sortRel = new Vector3();
		this._boundsSize = new Vector3();
		this._sortItems = [];
		this._sortTargets = [];
		this.sharedLineMat = new LineMaterial({
			color: new Color("#2196f3").getHex(),
			linewidth: 1.5,
			worldUnits: false,
			transparent: true,
			opacity: .88,
			depthTest: true
		});
		this.sharedLineMat.resolution.set(this.viewportWidth, this.viewportHeight);
		this.sharedSkinnedWireMat = new MeshBasicMaterial({
			color: new Color("#2196f3"),
			transparent: true,
			opacity: .88,
			depthTest: true,
			depthWrite: false,
			side: 2
		});
		const skinnedThickUniform = this.skinnedWireUniform;
		this.sharedSkinnedWireMat.customProgramCacheKey = () => "prismmesh-skinned-wire-v1";
		this.sharedSkinnedWireMat.onBeforeCompile = (shader) => {
			shader.uniforms.uWireLineThickness = skinnedThickUniform;
			shader.vertexShader = `
        attribute vec3 aBary;
        varying vec3 vWireBary;
        ` + shader.vertexShader;
			shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
        #include <begin_vertex>
        vWireBary = aBary;
        `);
			shader.fragmentShader = `
        uniform float uWireLineThickness;
        varying vec3 vWireBary;
        ` + shader.fragmentShader;
			shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
        vec3 wireFw = max(fwidth(vWireBary), vec3(0.00015));
        float wireWidthPx = max(0.45, uWireLineThickness);
        vec3 wireA3 = smoothstep(vec3(0.0), wireFw * wireWidthPx, vWireBary);
        float wireEdge = 1.0 - min(min(wireA3.x, wireA3.y), wireA3.z);
        if (wireEdge < 0.08) discard;
        diffuseColor.a *= wireEdge;
        #include <opaque_fragment>
        `);
		};
		this.sharedUniforms = {
			uNormalColorMode: { value: 0 },
			uFlatRender: { value: 0 },
			uAmbientEnvScale: { value: 1 },
			uContourMode: { value: 0 },
			uContourDensity: { value: 24 },
			uContourAxis: { value: 0 },
			uContourTiltDir: { value: new Vector3(0, 1, 0) },
			uContourLineThickness: { value: 1.2 },
			uContourColor: { value: new Color("#2196f3") }
		};
	}
	setViewportSize(width, height) {
		this.viewportWidth = Math.max(1, width);
		this.viewportHeight = Math.max(1, height);
		this.sharedLineMat.resolution.set(this.viewportWidth, this.viewportHeight);
	}
	bindModel(root) {
		this.disposeOverlays();
		this.entries = [];
		this.currentDensity = -1;
		let meshCount = 0;
		let triangleCount = 0;
		const claimedMaterials = /* @__PURE__ */ new Set();
		root.traverse((obj) => {
			if (!obj.isMesh) return;
			const mesh = obj;
			if (mesh.userData.__isInspectorOverlay) return;
			meshCount += 1;
			let principalAxis = [
				0,
				1,
				0
			];
			const localBoundsCenter = new Vector3();
			let localBoundsDiag = 0;
			const geom = mesh.geometry;
			if (geom) {
				if (!geom.attributes.normal) geom.computeVertexNormals();
				if (!geom.boundingBox) geom.computeBoundingBox();
				if (geom.boundingBox && !geom.boundingBox.isEmpty()) {
					geom.boundingBox.getCenter(localBoundsCenter);
					geom.boundingBox.getSize(this._boundsSize);
					localBoundsDiag = this._boundsSize.length();
				}
				if (geom.attributes.position) principalAxis = computePrincipalAxis(geom.attributes.position.array);
				if (geom.index) triangleCount += Math.floor(geom.index.count / 3);
				else if (geom.attributes.position) triangleCount += Math.floor(geom.attributes.position.count / 3);
			}
			const rawMats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
			const upgradedMats = [];
			const originals = [];
			for (const rawMat of rawMats) {
				const phys = this.upgradeToInspectorMaterial(rawMat, principalAxis, claimedMaterials);
				claimedMaterials.add(phys);
				originals.push({
					color: phys.color.clone(),
					map: phys.map ?? null,
					roughness: phys.roughness,
					metalness: phys.metalness,
					envMapIntensity: phys.envMapIntensity,
					clearcoat: phys.clearcoat,
					opacity: phys.opacity,
					transparent: phys.transparent,
					alphaTest: phys.alphaTest,
					depthWrite: phys.depthWrite,
					side: phys.side,
					emissive: phys.emissive.clone(),
					emissiveIntensity: phys.emissiveIntensity
				});
				upgradedMats.push(phys);
			}
			mesh.material = Array.isArray(mesh.material) ? upgradedMats : upgradedMats[0];
			const origRenderOrder = mesh.renderOrder;
			const origFrustumCulled = mesh.frustumCulled;
			let dominantBoneIndex = -1;
			const boneLocalCenter = new Vector3();
			if (mesh.isSkinnedMesh) {
				mesh.frustumCulled = false;
				const skinned = mesh;
				if (geom && skinned.skeleton?.boneInverses) {
					const domIdx = computeDominantBoneIndex(geom);
					if (domIdx >= 0 && skinned.skeleton.boneInverses[domIdx]) {
						dominantBoneIndex = domIdx;
						boneLocalCenter.copy(localBoundsCenter).applyMatrix4(skinned.bindMatrix).applyMatrix4(skinned.skeleton.boneInverses[domIdx]);
					}
				}
			}
			mesh.userData.__origRenderOrder = origRenderOrder;
			this.entries.push({
				mesh,
				materials: upgradedMats,
				originals,
				origRenderOrder,
				origFrustumCulled,
				principalAxis: new Vector3(principalAxis[0], principalAxis[1], principalAxis[2]),
				localBoundsCenter,
				boneLocalCenter,
				dominantBoneIndex,
				localBoundsDiag,
				wantsBackPass: false,
				backPassMesh: null,
				backPassMaterials: [],
				edgeOverlay: null,
				skinnedWireOverlay: null
			});
		});
		return {
			meshCount,
			triangleCount
		};
	}
	upgradeToInspectorMaterial(mat, principalAxis, claimedMaterials) {
		let phys;
		if (mat && mat.isMeshPhysicalMaterial) phys = claimedMaterials.has(mat) ? mat.clone() : mat;
		else {
			const anyMat = mat ?? {};
			const derivedRoughness = typeof anyMat.roughness === "number" ? anyMat.roughness : typeof anyMat.shininess === "number" ? Math.max(.12, Math.min(.95, 1 - Math.sqrt(Math.max(0, anyMat.shininess) / 120))) : .5;
			phys = new MeshPhysicalMaterial({
				name: typeof anyMat.name === "string" ? anyMat.name : "",
				color: anyMat.color instanceof Color ? anyMat.color.clone() : new Color(0xdbe2ea),
				map: anyMat.map ?? null,
				normalMap: anyMat.normalMap ?? null,
				normalScale: anyMat.normalScale instanceof Vector2 ? anyMat.normalScale.clone() : new Vector2(1, 1),
				bumpMap: anyMat.bumpMap ?? null,
				bumpScale: typeof anyMat.bumpScale === "number" ? anyMat.bumpScale : 1,
				displacementMap: anyMat.displacementMap ?? null,
				displacementScale: typeof anyMat.displacementScale === "number" ? anyMat.displacementScale : 1,
				roughnessMap: anyMat.roughnessMap ?? null,
				metalnessMap: anyMat.metalnessMap ?? null,
				aoMap: anyMat.aoMap ?? null,
				aoMapIntensity: typeof anyMat.aoMapIntensity === "number" ? anyMat.aoMapIntensity : 1,
				lightMap: anyMat.lightMap ?? null,
				lightMapIntensity: typeof anyMat.lightMapIntensity === "number" ? anyMat.lightMapIntensity : 1,
				specularIntensityMap: anyMat.specularMap ?? null,
				emissive: anyMat.emissive instanceof Color ? anyMat.emissive.clone() : new Color(0),
				emissiveMap: anyMat.emissiveMap ?? null,
				emissiveIntensity: typeof anyMat.emissiveIntensity === "number" ? anyMat.emissiveIntensity : 1,
				alphaMap: anyMat.alphaMap ?? null,
				roughness: derivedRoughness,
				metalness: typeof anyMat.metalness === "number" ? anyMat.metalness : 0,
				opacity: typeof anyMat.opacity === "number" ? anyMat.opacity : 1,
				transparent: Boolean(anyMat.transparent),
				alphaTest: typeof anyMat.alphaTest === "number" ? anyMat.alphaTest : 0,
				alphaHash: Boolean(anyMat.alphaHash),
				depthWrite: typeof anyMat.depthWrite === "boolean" ? anyMat.depthWrite : true,
				premultipliedAlpha: Boolean(anyMat.premultipliedAlpha),
				blending: typeof anyMat.blending === "number" ? anyMat.blending : 1,
				side: anyMat.side ?? 0,
				vertexColors: Boolean(anyMat.vertexColors),
				flatShading: Boolean(anyMat.flatShading)
			});
		}
		const axisVec = new Vector3(principalAxis[0], principalAxis[1], principalAxis[2]);
		this.attachInspectorShader(phys, axisVec);
		return phys;
	}
	attachInspectorShader(material, meshPrincipalAxis) {
		const uniforms = this.sharedUniforms;
		const meshAxisUniform = { value: meshPrincipalAxis };
		material.customProgramCacheKey = () => "prismmesh-inspector-v4";
		material.onBeforeCompile = (shader) => {
			shader.uniforms.uNormalColorMode = uniforms.uNormalColorMode;
			shader.uniforms.uFlatRender = uniforms.uFlatRender;
			shader.uniforms.uAmbientEnvScale = uniforms.uAmbientEnvScale;
			shader.uniforms.uContourMode = uniforms.uContourMode;
			shader.uniforms.uContourDensity = uniforms.uContourDensity;
			shader.uniforms.uContourAxis = uniforms.uContourAxis;
			shader.uniforms.uContourTiltDir = uniforms.uContourTiltDir;
			shader.uniforms.uContourLineThickness = uniforms.uContourLineThickness;
			shader.uniforms.uContourColor = uniforms.uContourColor;
			shader.uniforms.uMeshPrincipalAxis = meshAxisUniform;
			shader.vertexShader = `
        uniform vec3 uMeshPrincipalAxis;
        varying vec3 vInspectorWorldPos;
        varying vec3 vInspectorWorldNormal;
        varying vec3 vInspectorWorldMeshAxis;
        ` + shader.vertexShader;
			shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `
        #include <project_vertex>
        vec4 inspWorldPos = modelMatrix * vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          inspWorldPos = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        #endif
        vInspectorWorldPos = inspWorldPos.xyz;
        vec3 rawWorldNormal = mat3(modelMatrix) * objectNormal;
        vInspectorWorldNormal = length(rawWorldNormal) > 0.0001 ? normalize(rawWorldNormal) : vec3(0.0, 1.0, 0.0);
        vec3 rawAxis = mat3(modelMatrix) * uMeshPrincipalAxis;
        vInspectorWorldMeshAxis = length(rawAxis) > 0.0001 ? normalize(rawAxis) : vec3(0.0, 1.0, 0.0);
        `);
			shader.fragmentShader = `
        uniform float uNormalColorMode;
        uniform float uFlatRender;
        uniform float uAmbientEnvScale;
        uniform float uContourMode;
        uniform float uContourDensity;
        uniform float uContourAxis;
        uniform vec3 uContourTiltDir;
        uniform float uContourLineThickness;
        uniform vec3 uContourColor;
        varying vec3 vInspectorWorldPos;
        varying vec3 vInspectorWorldNormal;
        varying vec3 vInspectorWorldMeshAxis;
        ` + shader.fragmentShader;
			shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_maps>", `
        #include <lights_fragment_maps>
        #if defined( RE_IndirectDiffuse )
          iblIrradiance *= uAmbientEnvScale;
        #endif
        `);
			shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_maps>", `
        #include <normal_fragment_maps>
        if (uNormalColorMode > 0.5) {
          vec3 inspN = normal;
          if (uNormalColorMode < 1.5) {
            inspN = normalize(vec3(
              dot(viewMatrix[0].xyz, normal),
              dot(viewMatrix[1].xyz, normal),
              dot(viewMatrix[2].xyz, normal)
            ));
          } else {
            inspN = normalize(normal);
          }
          diffuseColor.rgb = inspN * 0.5 + 0.5;
        }
        `);
			shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
        if (uFlatRender > 0.5) {
          outgoingLight = diffuseColor.rgb + totalEmissiveRadiance;
        }
        if (uContourMode > 0.5) {
          float inspContourMask = 0.0;
          // Sample width hardcoded to 1.2; line thickness widens the contour stroke cleanly
          float sampleFeather = 1.2 * 1.55;
          float lineCore = max(0.0, (uContourLineThickness - 0.5) * 0.72);
          float bandStart = lineCore;
          float bandEnd = lineCore + sampleFeather;

          if (uContourAxis < 0.5) {
            vec3 tiltAxis = normalize(vInspectorWorldMeshAxis);
            float c = dot(vInspectorWorldPos, tiltAxis) * uContourDensity;
            float fw = fwidth(c);
            float d = abs(fract(c - 0.5) - 0.5) / max(fw, 0.00015);
            inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
          } else if (uContourAxis < 1.5) {
            vec3 tiltDir = normalize(uContourTiltDir);
            float c = dot(vInspectorWorldPos, tiltDir) * uContourDensity;
            float fw = fwidth(c);
            float d = abs(fract(c - 0.5) - 0.5) / max(fw, 0.00015);
            inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
          } else if (uContourAxis < 2.5) {
            vec3 nWorld = normalize(vInspectorWorldNormal);
            vec3 refDir = normalize(uContourTiltDir);
            float angleVal = acos(clamp(dot(nWorld, refDir), -0.9999, 0.9999));
            float c = angleVal * (uContourDensity * 0.35);
            float fw = fwidth(c);
            if (fw > 0.00008) {
              float d = abs(fract(c - 0.5) - 0.5) / fw;
              inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
            }
          } else if (uContourAxis < 3.5) {
            float c = vInspectorWorldPos.y * uContourDensity;
            float d = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), 0.00015);
            inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
          } else if (uContourAxis < 4.5) {
            float c = vInspectorWorldPos.x * uContourDensity;
            float d = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), 0.00015);
            inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
          } else if (uContourAxis < 5.5) {
            float c = vInspectorWorldPos.z * uContourDensity;
            float d = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), 0.00015);
            inspContourMask = 1.0 - smoothstep(bandStart, bandEnd, d);
          } else {
            vec3 c = vInspectorWorldPos * uContourDensity;
            vec3 d = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), vec3(0.00015));
            vec3 line3 = 1.0 - smoothstep(vec3(bandStart), vec3(bandEnd), d);
            inspContourMask = max(line3.x, max(line3.y, line3.z));
          }

          if (uContourMode > 1.5) {
            if (inspContourMask < 0.06) discard;
            outgoingLight = uContourColor;
            diffuseColor.a = clamp(diffuseColor.a * inspContourMask + inspContourMask, 0.0, 1.0);
          } else {
            outgoingLight = mix(outgoingLight, uContourColor, inspContourMask * 0.92);
          }
        }
        #include <opaque_fragment>
        `);
		};
		material.needsUpdate = true;
	}
	ensureBackPassMesh(entry) {
		if (entry.backPassMesh || !entry.mesh.geometry) return;
		const backMats = entry.materials.map((frontMat) => {
			const backMat = frontMat.clone();
			backMat.side = 1;
			backMat.depthWrite = false;
			backMat.transparent = true;
			this.attachInspectorShader(backMat, entry.principalAxis.clone());
			return backMat;
		});
		const matArg = Array.isArray(entry.mesh.material) ? backMats : backMats[0];
		let backMesh;
		if (entry.mesh.isSkinnedMesh) {
			const src = entry.mesh;
			const backSkinned = new SkinnedMesh(src.geometry, matArg);
			backSkinned.bindMode = src.bindMode;
			backSkinned.bind(src.skeleton, src.bindMatrix);
			backSkinned.bindMatrixInverse.copy(src.bindMatrixInverse);
			if (src.morphTargetInfluences) backSkinned.morphTargetInfluences = src.morphTargetInfluences;
			if (src.morphTargetDictionary) backSkinned.morphTargetDictionary = src.morphTargetDictionary;
			backSkinned.position.copy(src.position);
			backSkinned.quaternion.copy(src.quaternion);
			backSkinned.scale.copy(src.scale);
			src.parent?.add(backSkinned);
			backMesh = backSkinned;
		} else {
			backMesh = new Mesh(entry.mesh.geometry, matArg);
			if (entry.mesh.morphTargetInfluences) backMesh.morphTargetInfluences = entry.mesh.morphTargetInfluences;
			if (entry.mesh.morphTargetDictionary) backMesh.morphTargetDictionary = entry.mesh.morphTargetDictionary;
			entry.mesh.add(backMesh);
		}
		backMesh.userData.__isInspectorOverlay = true;
		backMesh.userData.__origRenderOrder = entry.origRenderOrder;
		backMesh.frustumCulled = false;
		backMesh.renderOrder = -1;
		backMesh.castShadow = false;
		backMesh.receiveShadow = entry.mesh.receiveShadow;
		backMesh.visible = false;
		entry.backPassMesh = backMesh;
		entry.backPassMaterials = backMats;
	}
	updateSortDepths(camera) {
		camera.getWorldDirection(this._sortForward);
		camera.getWorldPosition(this._sortCamPos);
		this._sortItems.length = 0;
		this._sortTargets.length = 0;
		for (const entry of this.entries) {
			const skinned = entry.mesh;
			if (skinned.isSkinnedMesh && entry.dominantBoneIndex >= 0 && skinned.skeleton?.bones?.[entry.dominantBoneIndex]) {
				const bone = skinned.skeleton.bones[entry.dominantBoneIndex];
				this._sortCenter.copy(entry.boneLocalCenter).applyMatrix4(bone.matrixWorld);
				if (skinned.bindMode === "detached") this._sortCenter.applyMatrix4(skinned.bindMatrixInverse).applyMatrix4(skinned.matrixWorld);
			} else this._sortCenter.copy(entry.localBoundsCenter).applyMatrix4(entry.mesh.matrixWorld);
			if (entry.backPassMesh) {
				entry.backPassMesh.visible = entry.wantsBackPass && entry.mesh.visible;
				if (skinned.isSkinnedMesh && entry.backPassMesh.visible) {
					const backSkinned = entry.backPassMesh;
					backSkinned.position.copy(skinned.position);
					backSkinned.quaternion.copy(skinned.quaternion);
					backSkinned.scale.copy(skinned.scale);
					backSkinned.bindMode = skinned.bindMode;
					backSkinned.bindMatrix.copy(skinned.bindMatrix);
					backSkinned.bindMatrixInverse.copy(skinned.bindMatrixInverse);
					backSkinned.updateMatrixWorld();
				}
			}
			this._sortRel.copy(this._sortCenter).sub(this._sortCamPos);
			const depth = this._sortRel.dot(this._sortForward);
			const scale = entry.mesh.matrixWorld.getMaxScaleOnAxis() || 1;
			const diag = entry.localBoundsDiag * scale;
			const worldPos = [
				this._sortCenter.x,
				this._sortCenter.y,
				this._sortCenter.z
			];
			this._sortTargets.push(entry.mesh);
			this._sortItems.push({
				worldPos,
				depth,
				diag,
				origRenderOrder: entry.origRenderOrder,
				pass: entry.mesh.renderOrder < 0 ? "back" : "front"
			});
			if (entry.backPassMesh && entry.backPassMesh.visible) {
				this._sortTargets.push(entry.backPassMesh);
				this._sortItems.push({
					worldPos,
					depth,
					diag,
					origRenderOrder: entry.origRenderOrder,
					pass: "back"
				});
			}
		}
		const keys = computeTransparentSortKeys(this._sortItems, .06);
		for (let i = 0; i < this._sortTargets.length; i++) this._sortTargets[i].userData.__sortKey = keys[i];
	}
	applySettings(settings) {
		this.sharedUniforms.uNormalColorMode.value = settings.normalColorMode === "world" ? 1 : settings.normalColorMode === "view" ? 2 : 0;
		this.sharedUniforms.uFlatRender.value = settings.flatRender ? 1 : 0;
		this.sharedUniforms.uAmbientEnvScale.value = Math.min(1, Math.max(0, settings.ambientIntensity / .4));
		if (settings.overlayMode === "contour") this.sharedUniforms.uContourMode.value = settings.linesOnly ? 2 : 1;
		else this.sharedUniforms.uContourMode.value = 0;
		this.sharedUniforms.uContourDensity.value = settings.contourDensity / 2.4;
		this.sharedUniforms.uContourLineThickness.value = settings.lineThickness;
		const tiltDir = computeTiltedContourDirection(settings.contourTiltPitch, settings.contourTiltAzimuth);
		this.sharedUniforms.uContourTiltDir.value.set(tiltDir[0], tiltDir[1], tiltDir[2]);
		const axisMap = {
			auto: 0,
			tilted: 1,
			surface: 2,
			y: 3,
			x: 4,
			z: 5,
			grid: 6
		};
		this.sharedUniforms.uContourAxis.value = axisMap[settings.contourAxis] ?? 0;
		this.sharedUniforms.uContourColor.value.set(settings.lineColor);
		this.sharedLineMat.color.set(settings.lineColor);
		this.sharedLineMat.linewidth = Math.max(.5, settings.lineThickness * 1.25);
		this.sharedLineMat.resolution.set(this.viewportWidth, this.viewportHeight);
		this.skinnedWireUniform.value = settings.lineThickness;
		this.sharedSkinnedWireMat.color.set(settings.lineColor);
		this.sharedSkinnedWireMat.opacity = .25 + settings.wireframeDensity * .7;
		const showWireframe = settings.overlayMode === "wireframe";
		const densityChanged = Math.abs(this.currentDensity - settings.wireframeDensity) > .005;
		if (showWireframe && densityChanged) {
			this.rebuildWireframeOverlays(settings.wireframeDensity);
			this.currentDensity = settings.wireframeDensity;
		}
		const customTint = new Color(settings.materialColor);
		const hideBaseSurface = settings.overlayMode === "wireframe" && settings.linesOnly;
		const isContourLinesOnly = settings.overlayMode === "contour" && settings.linesOnly;
		const isGlobalTransparent = settings.alpha < .995;
		for (const entry of this.entries) {
			if (entry.edgeOverlay) entry.edgeOverlay.visible = showWireframe;
			if (entry.skinnedWireOverlay) entry.skinnedWireOverlay.visible = showWireframe;
			const useTwoPassSplit = isGlobalTransparent && !hideBaseSurface && !isContourLinesOnly && entry.origRenderOrder === 0;
			if (useTwoPassSplit) this.ensureBackPassMesh(entry);
			if (isGlobalTransparent) {
				entry.mesh.renderOrder = entry.originals.some((o) => o.side === 1) ? -1 : 1;
				entry.mesh.frustumCulled = false;
			} else {
				entry.mesh.renderOrder = entry.origRenderOrder;
				entry.mesh.frustumCulled = entry.mesh.isSkinnedMesh ? false : entry.origFrustumCulled;
			}
			const hasBackOnlyOrig = entry.originals.every((o) => o.side === 1);
			entry.wantsBackPass = Boolean(useTwoPassSplit && !hasBackOnlyOrig && entry.backPassMesh);
			if (entry.backPassMesh) {
				entry.backPassMesh.visible = entry.wantsBackPass && entry.mesh.visible;
				if (entry.mesh.isSkinnedMesh && entry.backPassMesh.visible) {
					const src = entry.mesh;
					const backSkinned = entry.backPassMesh;
					backSkinned.position.copy(src.position);
					backSkinned.quaternion.copy(src.quaternion);
					backSkinned.scale.copy(src.scale);
					backSkinned.bindMode = src.bindMode;
					backSkinned.bindMatrix.copy(src.bindMatrix);
					backSkinned.bindMatrixInverse.copy(src.bindMatrixInverse);
				}
			}
			for (let i = 0; i < entry.materials.length; i++) {
				const mat = entry.materials[i];
				const orig = entry.originals[i];
				const backMat = entry.backPassMaterials[i];
				const targetMats = backMat ? [mat, backMat] : [mat];
				const effectiveOpacity = orig.opacity * settings.alpha;
				const shouldBeTransparent = orig.transparent || isGlobalTransparent || isContourLinesOnly;
				const scaledAlphaTest = orig.alphaTest > 0 ? isGlobalTransparent ? Math.max(.002, orig.alphaTest * effectiveOpacity * .85) : orig.alphaTest : 0;
				for (let mIdx = 0; mIdx < targetMats.length; mIdx++) {
					const cur = targetMats[mIdx];
					const isBackPassMat = mIdx === 1;
					let needsMatUpdate = false;
					cur.visible = !hideBaseSurface;
					if (settings.normalColorMode !== "off") {
						if (cur.map !== orig.map) {
							cur.map = orig.map;
							needsMatUpdate = true;
						}
						cur.color.setHex(0xffffff);
					} else if (settings.colorMode === "original") {
						if (cur.map !== orig.map) {
							cur.map = orig.map;
							needsMatUpdate = true;
						}
						cur.color.copy(orig.color);
					} else if (settings.colorMode === "tint") {
						if (cur.map !== orig.map) {
							cur.map = orig.map;
							needsMatUpdate = true;
						}
						cur.color.copy(orig.color).multiply(customTint);
					} else {
						if (cur.map !== null) {
							cur.map = null;
							needsMatUpdate = true;
						}
						cur.color.copy(customTint);
					}
					if (cur.transparent !== shouldBeTransparent) {
						cur.transparent = shouldBeTransparent;
						needsMatUpdate = true;
					}
					cur.opacity = effectiveOpacity;
					const prevAlphaTestEnabled = cur.alphaTest > 0;
					const nextAlphaTestEnabled = scaledAlphaTest > 0;
					cur.alphaTest = scaledAlphaTest;
					if (prevAlphaTestEnabled !== nextAlphaTestEnabled) needsMatUpdate = true;
					cur.depthWrite = isBackPassMat ? false : isGlobalTransparent ? false : orig.depthWrite;
					cur.forceSinglePass = isGlobalTransparent;
					const desiredSide = isBackPassMat ? 1 : useTwoPassSplit && orig.side !== 1 ? 0 : orig.side;
					if (cur.side !== desiredSide) {
						cur.side = desiredSide;
						needsMatUpdate = true;
					}
					if (settings.overridePbr) {
						cur.roughness = settings.roughness;
						cur.metalness = settings.metalness;
						cur.clearcoat = settings.clearcoat;
					} else {
						cur.roughness = orig.roughness;
						cur.metalness = orig.metalness;
						cur.clearcoat = settings.clearcoat > 0 ? settings.clearcoat : orig.clearcoat;
					}
					cur.envMapIntensity = settings.flatRender ? 0 : settings.envIntensity;
					cur.polygonOffset = showWireframe && !settings.linesOnly;
					cur.polygonOffsetFactor = 1;
					cur.polygonOffsetUnits = 1;
					if (needsMatUpdate) cur.needsUpdate = true;
				}
			}
		}
	}
	rebuildWireframeOverlays(density) {
		const thresholdAngle = wireframeDensityToThresholdAngle(density);
		for (const entry of this.entries) if (entry.mesh.isSkinnedMesh) {
			if (!entry.skinnedWireOverlay && entry.mesh.geometry) {
				const src = entry.mesh;
				const wireGeom = buildBarycentricWireGeometry(src.geometry);
				const wireSkinned = new SkinnedMesh(wireGeom, this.sharedSkinnedWireMat);
				wireSkinned.userData.__isInspectorOverlay = true;
				wireSkinned.bind(src.skeleton, src.bindMatrix);
				wireSkinned.frustumCulled = false;
				wireSkinned.renderOrder = 2;
				src.parent?.add(wireSkinned);
				wireSkinned.position.copy(src.position);
				wireSkinned.rotation.copy(src.rotation);
				wireSkinned.scale.copy(src.scale);
				entry.skinnedWireOverlay = wireSkinned;
			}
		} else {
			if (entry.edgeOverlay) {
				entry.edgeOverlay.geometry.dispose();
				entry.mesh.remove(entry.edgeOverlay);
				entry.edgeOverlay = null;
			}
			if (entry.mesh.geometry) {
				const edgesGeo = new EdgesGeometry(entry.mesh.geometry, thresholdAngle);
				const posAttr = edgesGeo.attributes.position;
				if (posAttr && posAttr.count >= 2) {
					const lineSegGeo = new LineSegmentsGeometry();
					lineSegGeo.setPositions(posAttr.array);
					const lines = new LineSegments2(lineSegGeo, this.sharedLineMat);
					lines.userData.__isInspectorOverlay = true;
					lines.frustumCulled = false;
					lines.renderOrder = 2;
					entry.mesh.add(lines);
					entry.edgeOverlay = lines;
				}
				edgesGeo.dispose();
			}
		}
	}
	disposeOverlays() {
		for (const entry of this.entries) {
			if (entry.edgeOverlay) {
				entry.edgeOverlay.geometry.dispose();
				entry.mesh.remove(entry.edgeOverlay);
				entry.edgeOverlay = null;
			}
			if (entry.skinnedWireOverlay) {
				entry.skinnedWireOverlay.geometry.dispose();
				entry.skinnedWireOverlay.parent?.remove(entry.skinnedWireOverlay);
				entry.skinnedWireOverlay = null;
			}
			if (entry.backPassMesh) {
				entry.backPassMesh.parent?.remove(entry.backPassMesh);
				entry.backPassMesh = null;
			}
			for (const backMat of entry.backPassMaterials) backMat.dispose();
			entry.backPassMaterials = [];
		}
	}
	dispose() {
		this.disposeOverlays();
		this.sharedLineMat.dispose();
		this.sharedSkinnedWireMat.dispose();
		this.entries = [];
	}
};
// src/engine/zipLoader.ts
function unzipAsync(buffer) {
	return new Promise((resolve, reject) => {
		unzip(buffer, (err, files) => {
			if (err) reject(err);
			else resolve(files);
		});
	});
}
async function extractModelArchive(file) {
	const ext = getExtension(file.name);
	const buffer = new Uint8Array(await file.arrayBuffer());
	const entries = /* @__PURE__ */ new Map();
	const blobUrls = /* @__PURE__ */ new Map();
	if (ext === "zip") {
		const rawFiles = await unzipAsync(buffer);
		for (const [rawPath, bytes] of Object.entries(rawFiles)) {
			if (isIgnoredArchiveEntry(rawPath)) continue;
			const norm = normalizeArchivePath(rawPath);
			if (!norm) continue;
			entries.set(norm, bytes);
		}
	} else {
		const norm = normalizeArchivePath(file.name);
		entries.set(norm, buffer);
	}
	for (const [path, bytes] of entries.entries()) {
		const copy = new Uint8Array(bytes.byteLength);
		copy.set(bytes);
		const blob = new Blob([copy.buffer], { type: getMimeTypeForFile(path) });
		blobUrls.set(path, URL.createObjectURL(blob));
	}
	const allPaths = Array.from(entries.keys());
	const candidates = findCandidateModels(allPaths);
	if (candidates.length === 0) {
		for (const url of blobUrls.values()) URL.revokeObjectURL(url);
		throw new Error("No supported 3D model found in archive (.glb, .gltf, .fbx, .obj, .dae, .ply, .stl).");
	}
	let metaName;
	let metaAuthor;
	let isOsgjsZUp = allPaths.some((p) => p.toLowerCase().endsWith(".osgjs"));
	const infoPath = allPaths.find((p) => p.toLowerCase().endsWith("info.json"));
	if (infoPath) try {
		const text = new TextDecoder().decode(entries.get(infoPath));
		const parsed = JSON.parse(text);
		if (typeof parsed.name === "string" && parsed.name.trim()) metaName = parsed.name.trim();
		if (typeof parsed.author === "string" && parsed.author.trim()) metaAuthor = parsed.author.trim();
		if (typeof parsed.format === "string" && parsed.format.includes("osgjs")) isOsgjsZUp = true;
	} catch {}
	return {
		archiveName: file.name,
		entries,
		blobUrls,
		candidates,
		metaName,
		metaAuthor,
		isOsgjsZUp,
		dispose: () => {
			for (const url of blobUrls.values()) URL.revokeObjectURL(url);
			blobUrls.clear();
		}
	};
}
function createTrackedLoadingManager(archive, modelDir) {
	const allPaths = Array.from(archive.entries.keys());
	const manager = new LoadingManager();
	let pendingItems = 0;
	let hasStarted = false;
	let idleResolvers = [];
	const flushIdle = () => {
		const list = idleResolvers;
		idleResolvers = [];
		for (const fn of list) fn();
	};
	manager.onStart = (_url, itemsLoaded, itemsTotal) => {
		hasStarted = true;
		pendingItems = Math.max(0, itemsTotal - itemsLoaded);
	};
	manager.onProgress = (_url, itemsLoaded, itemsTotal) => {
		hasStarted = true;
		pendingItems = Math.max(0, itemsTotal - itemsLoaded);
		if (pendingItems === 0) flushIdle();
	};
	manager.onLoad = () => {
		pendingItems = 0;
		flushIdle();
	};
	manager.onError = () => {
		pendingItems = Math.max(0, pendingItems - 1);
		if (pendingItems === 0) flushIdle();
	};
	const createdBlobUrls = new Set(archive.blobUrls.values());
	manager.setURLModifier((url) => {
		if (createdBlobUrls.has(url) || url.startsWith("data:")) return url;
		const resolved = resolveArchiveAssetPath(url, modelDir, allPaths);
		if (resolved && archive.blobUrls.has(resolved)) return archive.blobUrls.get(resolved);
		return url;
	});
	manager.addHandler(/\.tga$/i, new TGALoader(manager));
	manager.addHandler(/\.dds$/i, new DDSLoader(manager));
	const waitForIdle = () => new Promise((resolve) => {
		if (!hasStarted || pendingItems === 0) {
			setTimeout(() => {
				if (pendingItems === 0) resolve();
				else {
					const timer = setTimeout(resolve, 4e3);
					idleResolvers.push(() => {
						clearTimeout(timer);
						resolve();
					});
				}
			}, 25);
			return;
		}
		const timer = setTimeout(resolve, 4e3);
		idleResolvers.push(() => {
			clearTimeout(timer);
			resolve();
		});
	});
	return {
		manager,
		waitForIdle
	};
}
function getDrawableImageSize(image) {
	if (!image || typeof image !== "object") return null;
	const img = image;
	const w = img.naturalWidth || img.width || 0;
	const h = img.naturalHeight || img.height || 0;
	if (w > 0 && h > 0) return {
		w,
		h
	};
	return null;
}
function analyzeTextureAlpha(image) {
	const size = getDrawableImageSize(image);
	if (!size) return null;
	if (!(image instanceof HTMLImageElement) && !(image instanceof HTMLCanvasElement) && !(typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap)) return null;
	const sampleW = Math.min(128, size.w);
	const sampleH = Math.min(128, size.h);
	const canvas = document.createElement("canvas");
	canvas.width = sampleW;
	canvas.height = sampleH;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	if (!ctx) return null;
	try {
		ctx.drawImage(image, 0, 0, sampleW, sampleH);
	} catch {
		return null;
	}
	const data = ctx.getImageData(0, 0, sampleW, sampleH).data;
	const total = sampleW * sampleH;
	let opaqueCount = 0;
	let zeroCount = 0;
	let midCount = 0;
	let maxAlpha = 0;
	let minNonZeroAlpha = 255;
	let lumaMatches = 0;
	for (let i = 0; i < data.length; i += 4) {
		const r = data[i];
		const g = data[i + 1];
		const b = data[i + 2];
		const a = data[i + 3];
		if (a > maxAlpha) maxAlpha = a;
		if (a <= 10) zeroCount++;
		else {
			if (a < minNonZeroAlpha) minNonZeroAlpha = a;
			if (a >= 245) opaqueCount++;
			else {
				midCount++;
				const luma = .299 * r + .587 * g + .114 * b;
				if (Math.abs(a - luma) <= 24) lumaMatches++;
			}
		}
	}
	return {
		opaqueFraction: opaqueCount / total,
		zeroFraction: zeroCount / total,
		midFraction: midCount / total,
		maxAlpha,
		minNonZeroAlpha: minNonZeroAlpha === 255 && opaqueCount === 0 && midCount === 0 ? 0 : minNonZeroAlpha,
		lumaCorrelatedFraction: midCount > 0 ? lumaMatches / midCount : 0
	};
}
function repairLumaCorruptedAlphaCanvas(image, stats) {
	const size = getDrawableImageSize(image);
	if (!size) return null;
	const w = Math.min(2048, size.w);
	const h = Math.min(2048, size.h);
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	if (!ctx) return null;
	try {
		ctx.drawImage(image, 0, 0, w, h);
	} catch {
		return null;
	}
	const imgData = ctx.getImageData(0, 0, w, h);
	const d = imgData.data;
	const fullySolid = stats.zeroFraction < .005;
	const nearlySolid = stats.zeroFraction < .015;
	for (let i = 0; i < d.length; i += 4) {
		const a = d[i + 3];
		if (fullySolid) d[i + 3] = 255;
		else if (a <= 10) d[i + 3] = 0;
		else if (nearlySolid) d[i + 3] = 255;
		else {
			const luma = Math.max(18, .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]);
			const restored = Math.min(255, Math.round(a / luma * 255));
			d[i + 3] = restored >= 190 ? 255 : restored;
		}
	}
	ctx.putImageData(imgData, 0, 0);
	return canvas;
}
function loadHtmlImageFromUrl(url) {
	return new Promise((resolve) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => resolve(null);
		img.src = url;
	});
}
function computeUvSpan(attr) {
	let minU = 1e400;
	let maxU = -1e400;
	let minV = 1e400;
	let maxV = -1e400;
	const count = attr.count;
	const step = Math.max(1, Math.floor(count / 500));
	for (let i = 0; i < count; i += step) {
		const u = attr.getX(i);
		const v = attr.getY(i);
		if (u < minU) minU = u;
		if (u > maxU) maxU = u;
		if (v < minV) minV = v;
		if (v > maxV) maxV = v;
	}
	if (!Number.isFinite(minU) || !Number.isFinite(minV)) return 0;
	return maxU - minU + (maxV - minV);
}
function repairDegenerateUvAttributes(geom) {
	if (!geom || !geom.attributes) return;
	const uv0 = geom.attributes.uv;
	if ((uv0 ? computeUvSpan(uv0) : 0) >= 1e-4) return;
	for (const altKey of [
		"uv1",
		"uv2",
		"uv3"
	]) {
		const alt = geom.attributes[altKey];
		if (alt && computeUvSpan(alt) >= .001) {
			geom.setAttribute("uv", alt);
			return;
		}
	}
}
async function sanitizeAndFinalizeMaterials(root, archive, format, maxAnisotropy) {
	const allPaths = Array.from(archive.entries.keys());
	const seenTextures = /* @__PURE__ */ new Set();
	const analyzedTexStats = /* @__PURE__ */ new Map();
	const texToReplace = /* @__PURE__ */ new Map();
	root.traverse((obj) => {
		if (!obj.isMesh) return;
		const mesh = obj;
		repairDegenerateUvAttributes(mesh.geometry);
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const mat of mats) {
			if (!mat) continue;
			const m = mat;
			for (const key of ["map", "emissiveMap"]) {
				const tex = m[key];
				if (tex && tex.isTexture) {
					tex.colorSpace = SRGBColorSpace;
					tex.anisotropy = maxAnisotropy;
					tex.needsUpdate = true;
					seenTextures.add(tex.uuid);
				}
			}
			for (const key of [
				"normalMap",
				"roughnessMap",
				"metalnessMap",
				"aoMap",
				"bumpMap",
				"alphaMap"
			]) {
				const tex = m[key];
				if (tex && tex.isTexture) {
					tex.anisotropy = maxAnisotropy;
					tex.needsUpdate = true;
					seenTextures.add(tex.uuid);
				}
			}
			const mainMap = m.map;
			if (mainMap && mainMap.isTexture && mainMap.image && !texToReplace.has(mainMap)) {
				const stats = analyzeTextureAlpha(mainMap.image);
				if (stats) texToReplace.set(mainMap, { stats });
			}
		}
	});
	for (const [tex, { stats }] of texToReplace.entries()) {
		let currentStats = stats;
		const siblingPath = findNonAlphaSiblingPath(tex.name || (tex.userData && typeof tex.userData.uri === "string" ? tex.userData.uri : "") || (tex.userData && typeof tex.userData.name === "string" ? tex.userData.name : "") || "", allPaths);
		let replacedWithSibling = false;
		if (siblingPath && archive.blobUrls.has(siblingPath)) {
			const siblingImg = await loadHtmlImageFromUrl(archive.blobUrls.get(siblingPath));
			if (siblingImg) {
				const sibStats = analyzeTextureAlpha(siblingImg);
				if (sibStats && (sibStats.opaqueFraction > stats.opaqueFraction + .05 || stats.lumaCorrelatedFraction > .35 && sibStats.lumaCorrelatedFraction < stats.lumaCorrelatedFraction)) {
					tex.image = siblingImg;
					tex.needsUpdate = true;
					currentStats = sibStats;
					replacedWithSibling = true;
				}
			}
		}
		if (!replacedWithSibling && shouldRepairLumaCorruptedAlpha(currentStats)) {
			const repaired = repairLumaCorruptedAlphaCanvas(tex.image, currentStats);
			if (repaired) {
				tex.image = repaired;
				tex.needsUpdate = true;
				const postStats = analyzeTextureAlpha(repaired);
				if (postStats) currentStats = postStats;
			}
		}
		analyzedTexStats.set(tex.uuid, currentStats);
	}
	root.traverse((obj) => {
		if (!obj.isMesh) return;
		const mesh = obj;
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const mat of mats) {
			if (!mat) continue;
			const anyMat = mat;
			const map = anyMat.map;
			if (format === "obj" && map && anyMat.color && anyMat.color.r === 0 && anyMat.color.g === 0 && anyMat.color.b === 0) anyMat.color.setHex(0xffffff);
			if (map && !anyMat.alphaMap) {
				const stats = analyzedTexStats.get(map.uuid);
				if (stats && anyMat.transparent) {
					const alphaKind = classifyMaterialAlphaMode(stats);
					if (alphaKind === "opaque") {
						anyMat.transparent = false;
						anyMat.depthWrite = true;
						anyMat.alphaTest = 0;
						anyMat.needsUpdate = true;
					} else if (alphaKind === "cutout") {
						anyMat.alphaTest = Math.max(anyMat.alphaTest || 0, .25);
						anyMat.transparent = false;
						anyMat.depthWrite = true;
						anyMat.needsUpdate = true;
					} else {
						anyMat.transparent = true;
						anyMat.alphaTest = 0;
						const decalOrder = getOverlayDecalRenderOrder(anyMat.name || mesh.name);
						if (decalOrder > 0) {
							anyMat.depthWrite = false;
							mesh.renderOrder = Math.max(mesh.renderOrder, decalOrder);
						}
						anyMat.needsUpdate = true;
					}
				}
			}
		}
	});
	return seenTextures.size;
}
async function loadModelFromArchive(archive, modelPath, maxAnisotropy = 4) {
	const target = (modelPath ? archive.candidates.find((c) => c.path === modelPath) : void 0) ?? archive.candidates[0];
	const slashIdx = target.path.lastIndexOf("/");
	const modelDir = slashIdx >= 0 ? target.path.slice(0, slashIdx) : "";
	const modelUrl = archive.blobUrls.get(target.path);
	if (!modelUrl) throw new Error(`Missing blob URL for ${target.path}`);
	const { manager, waitForIdle } = createTrackedLoadingManager(archive, modelDir);
	const format = target.format;
	let root;
	let animations = [];
	if (format === "glb" || format === "gltf") {
		const gltfLoader = new GLTFLoader(manager);
		const draco = new DRACOLoader(manager);
		draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
		gltfLoader.setDRACOLoader(draco);
		const gltf = await gltfLoader.loadAsync(modelUrl);
		root = gltf.scene || gltf.scenes[0];
		animations = gltf.animations ?? [];
		draco.dispose();
	} else if (format === "fbx") {
		const group = await new FBXLoader(manager).loadAsync(modelUrl);
		root = group;
		animations = group.animations ?? [];
	} else if (format === "dae") {
		const dae = await new ColladaLoader(manager).loadAsync(modelUrl);
		if (!dae) throw new Error(`Failed to parse Collada file: ${target.path}`);
		root = dae.scene;
		animations = dae.animations ?? dae.scene.animations ?? [];
	} else if (format === "obj") {
		const objLoader = new OBJLoader(manager);
		const allPaths = Array.from(archive.entries.keys());
		const baseNoExt = target.path.replace(/\.obj$/i, "").toLowerCase();
		const mtlPath = allPaths.find((p) => p.toLowerCase() === `${baseNoExt}.mtl`) ?? allPaths.find((p) => p.toLowerCase().endsWith(".mtl"));
		if (mtlPath && archive.blobUrls.has(mtlPath)) {
			const mtlLoader = new MTLLoader(manager);
			const mtlDirIdx = mtlPath.lastIndexOf("/");
			const trackedMtl = createTrackedLoadingManager(archive, mtlDirIdx >= 0 ? mtlPath.slice(0, mtlDirIdx) : "");
			mtlLoader.manager = trackedMtl.manager;
			const materials = await mtlLoader.loadAsync(archive.blobUrls.get(mtlPath));
			materials.preload();
			await trackedMtl.waitForIdle();
			objLoader.setMaterials(materials);
		}
		root = await objLoader.loadAsync(modelUrl);
	} else if (format === "stl") {
		const geometry = await new STLLoader(manager).loadAsync(modelUrl);
		geometry.computeVertexNormals();
		const mat = new MeshStandardMaterial({
			color: 0xd8dee9,
			roughness: .45,
			metalness: .15
		});
		root = new Mesh(geometry, mat);
	} else {
		const geometry = await new PLYLoader(manager).loadAsync(modelUrl);
		geometry.computeVertexNormals();
		const hasColors = Boolean(geometry.attributes.color);
		const mat = new MeshStandardMaterial({
			color: 0xffffff,
			vertexColors: hasColors,
			roughness: .5,
			metalness: .1
		});
		root = new Mesh(geometry, mat);
	}
	await waitForIdle();
	const textureCount = await sanitizeAndFinalizeMaterials(root, archive, format, maxAnisotropy);
	const displayName = archive.metaName ?? target.path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? archive.archiveName;
	return {
		root,
		animations,
		name: displayName,
		author: archive.metaAuthor,
		format: format.toUpperCase(),
		textureCount,
		isOsgjsZUp: archive.isOsgjsZUp,
		activeModelFile: target.path,
		availableModelFiles: archive.candidates.map((c) => c.path)
	};
}
function disposeObject3D(root) {
	if (!root) return;
	root.traverse((obj) => {
		const mesh = obj;
		if (mesh.geometry) mesh.geometry.dispose();
		if (mesh.material) {
			const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
			for (const mat of mats) {
				if (!mat) continue;
				const m = mat;
				for (const val of Object.values(m)) if (val && val.isTexture) val.dispose();
				mat.dispose();
			}
		}
	});
}
// src/components/ViewportCanvas.tsx
var import_jsx_runtime = require_jsx_runtime();
var BACKGROUND_COLORS = {
	obsidian: 1315860,
	graphite: 2500134,
	studio: 0xe4e6e9,
	blueprint: 727340
};
function detectSoftwareWebGL() {
	try {
		const canvas = document.createElement("canvas");
		const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
		if (!gl) return true;
		const ext = gl.getExtension("WEBGL_debug_renderer_info");
		const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
		const gpu = String(gl.getParameter(param) ?? "");
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
	} catch {
		return true;
	}
}
function createContactShadowTexture() {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
	grad.addColorStop(0, "rgba(0, 0, 0, 0.55)");
	grad.addColorStop(.5, "rgba(0, 0, 0, 0.22)");
	grad.addColorStop(1, "rgba(0, 0, 0, 0)");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, 256, 256);
	const tex = new CanvasTexture(canvas);
	tex.needsUpdate = true;
	return tex;
}
var ViewportCanvas = (0, import_react.forwardRef)(function ViewportCanvas({ settings, onStatsChange, onAnimationChange, onLoadingChange, onError, onSuggestUpAxis }, ref) {
	const mountRef = (0, import_react.useRef)(null);
	const [contextLost, setContextLost] = (0, import_react.useState)(false);
	const settingsRef = (0, import_react.useRef)(settings);
	settingsRef.current = settings;
	const callbacksRef = (0, import_react.useRef)({
		onStatsChange,
		onAnimationChange,
		onLoadingChange,
		onError,
		onSuggestUpAxis
	});
	callbacksRef.current = {
		onStatsChange,
		onAnimationChange,
		onLoadingChange,
		onError,
		onSuggestUpAxis
	};
	const engineRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const container = mountRef.current;
		if (!container) return;
		const isSoftwareGl = detectSoftwareWebGL();
		const width = Math.max(container.clientWidth, 1);
		const height = Math.max(container.clientHeight, 1);
		const renderer = new WebGLRenderer({
			antialias: !isSoftwareGl,
			powerPreference: "high-performance",
			alpha: false
		});
		renderer.outputColorSpace = SRGBColorSpace;
		renderer.toneMapping = 4;
		renderer.toneMappingExposure = .96;
		renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
		renderer.setSize(width, height);
		renderer.shadowMap.enabled = !isSoftwareGl;
		renderer.shadowMap.type = 2;
		renderer.setTransparentSort((a, b) => {
			if (a.groupOrder !== b.groupOrder) return a.groupOrder - b.groupOrder;
			if (a.renderOrder !== b.renderOrder) return a.renderOrder - b.renderOrder;
			if (settingsRef.current.alpha < .995) {
				const ka = a.object.userData.__sortKey;
				const kb = b.object.userData.__sortKey;
				if (typeof ka === "number" && typeof kb === "number" && ka !== kb) return kb - ka;
			}
			if (a.z !== b.z) return b.z - a.z;
			return a.id - b.id;
		});
		container.innerHTML = "";
		container.appendChild(renderer.domElement);
		const handleContextLost = (e) => {
			e.preventDefault();
			setContextLost(true);
		};
		const handleContextRestored = () => {
			setContextLost(false);
			requestRender();
		};
		renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
		renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);
		const scene = new Scene();
		scene.background = new Color(BACKGROUND_COLORS[settingsRef.current.background]);
		const pmremGenerator = new PMREMGenerator(renderer);
		const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), .04).texture;
		scene.environment = envTexture;
		pmremGenerator.dispose();
		const camera = new PerspectiveCamera(44, width / height, .05, 200);
		camera.position.set(2.85, 1.9, 3.5);
		const controls = new OrbitControls(camera, renderer.domElement);
		controls.target.set(0, .78, 0);
		controls.enableDamping = !isSoftwareGl;
		controls.dampingFactor = .07;
		controls.minDistance = .08;
		controls.maxDistance = 30;
		controls.maxPolarAngle = Math.PI * .92;
		controls.update();
		const anaglyph = new AnaglyphEffect(renderer, width, height);
		anaglyph.setSize(width, height);
		const hemiLight = new HemisphereLight(0xe5e7eb, 1842204, .65);
		scene.add(hemiLight);
		const keyLight = new DirectionalLight(0xfff5ea, 2.2);
		keyLight.castShadow = !isSoftwareGl;
		keyLight.shadow.mapSize.set(1024, 1024);
		keyLight.shadow.camera.near = .5;
		keyLight.shadow.camera.far = 20;
		const d = 3.2;
		keyLight.shadow.camera.left = -3.2;
		keyLight.shadow.camera.right = d;
		keyLight.shadow.camera.top = d;
		keyLight.shadow.camera.bottom = -3.2;
		keyLight.shadow.bias = -5e-4;
		keyLight.shadow.normalBias = .02;
		keyLight.target.position.set(0, 1, 0);
		scene.add(keyLight);
		scene.add(keyLight.target);
		const rimLight = new DirectionalLight(0xd4d4d8, .55);
		rimLight.position.set(-3.5, 2.8, -3.5);
		scene.add(rimLight);
		const lightGizmoGroup = new Group();
		const gizmoOrb = new Mesh(new OctahedronGeometry(.065, 0), new MeshBasicMaterial({ color: 0xfff5ea }));
		const beamGeo = new BufferGeometry().setFromPoints([new Vector3(0, 0, 0), new Vector3(0, 0, 0)]);
		const beamLine = new Line(beamGeo, new LineBasicMaterial({
			color: 0xa3a3a3,
			transparent: true,
			opacity: .35
		}));
		lightGizmoGroup.add(gizmoOrb);
		scene.add(lightGizmoGroup);
		scene.add(beamLine);
		const darkGridHelper = new GridHelper(10, 20, 3815994, 2368548);
		darkGridHelper.position.y = 0;
		scene.add(darkGridHelper);
		const studioGridHelper = new GridHelper(10, 20, 0xd0d4da, 0xdbe0e6);
		studioGridHelper.position.y = 0;
		studioGridHelper.visible = false;
		scene.add(studioGridHelper);
		const floorShadowMat = new ShadowMaterial({ opacity: .28 });
		const floorShadowPlane = new Mesh(new PlaneGeometry(14, 14), floorShadowMat);
		floorShadowPlane.rotation.x = -Math.PI / 2;
		floorShadowPlane.position.y = .001;
		floorShadowPlane.receiveShadow = true;
		scene.add(floorShadowPlane);
		const contactShadowTex = createContactShadowTexture();
		const contactShadow = new Mesh(new PlaneGeometry(2.6, 2.6), new MeshBasicMaterial({
			map: contactShadowTex,
			transparent: true,
			depthWrite: false,
			opacity: .36
		}));
		contactShadow.rotation.x = -Math.PI / 2;
		contactShadow.position.y = .003;
		scene.add(contactShadow);
		const modelRootHolder = new Group();
		scene.add(modelRootHolder);
		const visualController = new ModelVisualController();
		visualController.setViewportSize(width, height);
		let activeArchive = null;
		let activeModelObject = null;
		let activeRawGroup = null;
		let backdropMeshes = [];
		let appliedUpAxis = null;
		let appliedHideBackdrop = null;
		let mixer = null;
		let clips = [];
		let activeAction = null;
		let activeClipIndex = 0;
		let isPlaying = true;
		let playbackSpeed = 1;
		let lastAnimEmit = 0;
		const _box = new Box3();
		const _size = new Vector3();
		const _center = new Vector3();
		let frameId = 0;
		let loopActive = false;
		let renderBusy = false;
		let renderDirty = false;
		let disposed = false;
		let lastTickTime = performance.now();
		function afterDraw(cb) {
			if (disposed) return;
			const gl = renderer.getContext();
			const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
			gl.flush();
			const poll = () => {
				if (disposed) {
					if (sync) gl.deleteSync(sync);
					return;
				}
				if ((sync && gl.getSyncParameter(sync, gl.SYNC_STATUS)) === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
				else {
					if (sync) gl.deleteSync(sync);
					frameId = window.setTimeout(cb, 80);
				}
			};
			frameId = window.setTimeout(poll, 5);
		}
		function renderCurrentFrame() {
			const s = settingsRef.current;
			if (s.alpha < .995) {
				scene.updateMatrixWorld(true);
				visualController.updateSortDepths(camera);
			}
			if (s.anaglyphEnabled) {
				anaglyph.eyeSep = s.anaglyphEyeSep;
				anaglyph.planeDistance = Math.max(.6, camera.position.distanceTo(controls.target) * 1.08);
				anaglyph.render(scene, camera);
			} else renderer.render(scene, camera);
		}
		function emitAnimationState(force = false) {
			const now = performance.now();
			if (!force && now - lastAnimEmit < 100) return;
			lastAnimEmit = now;
			const clipInfos = clips.map((c, idx) => ({
				index: idx,
				name: c.name || `Clip ${idx + 1}`,
				duration: c.duration
			}));
			const activeClip = clips[activeClipIndex];
			callbacksRef.current.onAnimationChange({
				clips: clipInfos,
				activeClipIndex,
				isPlaying: clips.length > 0 && isPlaying,
				currentTime: activeAction ? activeAction.time % Math.max(activeClip?.duration || 1, .001) : 0,
				duration: activeClip ? activeClip.duration : 0,
				speed: playbackSpeed
			});
		}
		function shouldLoopContinuously() {
			return clips.length > 0 && isPlaying || settingsRef.current.autoRotate;
		}
		function tickLoop() {
			if (disposed) return;
			const now = performance.now();
			const dt = Math.min((now - lastTickTime) / 1e3, .1);
			lastTickTime = now;
			if (mixer && clips.length > 0 && isPlaying) {
				mixer.update(dt * playbackSpeed);
				emitAnimationState(false);
			}
			if (settingsRef.current.autoRotate) {
				controls.autoRotate = true;
				controls.autoRotateSpeed = 1.6;
			} else controls.autoRotate = false;
			controls.update();
			renderCurrentFrame();
			if (shouldLoopContinuously()) {
				if (isSoftwareGl) afterDraw(tickLoop);
				else frameId = requestAnimationFrame(tickLoop);
			} else loopActive = false;
		}
		function ensureLoopOrRender() {
			if (disposed) return;
			if (shouldLoopContinuously()) {
				if (!loopActive) {
					loopActive = true;
					lastTickTime = performance.now();
					if (isSoftwareGl) afterDraw(tickLoop);
					else frameId = requestAnimationFrame(tickLoop);
				}
			} else requestRender();
		}
		function requestRender() {
			if (disposed || loopActive) return;
			if (renderBusy) {
				renderDirty = true;
				return;
			}
			renderBusy = true;
			frameId = requestAnimationFrame(() => {
				if (disposed) return;
				renderDirty = false;
				controls.update();
				renderCurrentFrame();
				const done = () => {
					renderBusy = false;
					if (renderDirty && !disposed && !loopActive) requestRender();
				};
				if (isSoftwareGl) afterDraw(done);
				else done();
			});
		}
		function applyOrientationAndNormalize(upAxis, hideBackdrop) {
			if (!activeModelObject || !activeRawGroup) return;
			for (const bm of backdropMeshes) bm.visible = !hideBackdrop;
			activeModelObject.position.set(0, 0, 0);
			activeModelObject.scale.set(1, 1, 1);
			activeModelObject.rotation.set(0, 0, 0);
			if (upAxis === "y-") activeModelObject.rotation.z = Math.PI;
			else if (upAxis === "z+") activeModelObject.rotation.x = -Math.PI / 2;
			else if (upAxis === "z-") activeModelObject.rotation.x = Math.PI / 2;
			activeModelObject.updateMatrixWorld(true);
			_box.makeEmpty();
			const tmpBox = new Box3();
			activeRawGroup.traverse((obj) => {
				if (obj.isMesh && obj.visible && !obj.userData.__isInspectorOverlay) {
					tmpBox.setFromObject(obj);
					if (!tmpBox.isEmpty()) _box.union(tmpBox);
				}
			});
			if (_box.isEmpty()) _box.setFromObject(activeModelObject);
			if (!_box.isEmpty()) {
				_box.getSize(_size);
				_box.getCenter(_center);
				const norm = computeNormalizedBoundsTransform(_size, _center, 2.2);
				activeModelObject.scale.setScalar(norm.scale);
				activeModelObject.position.set(norm.offset.x, norm.offset.y, norm.offset.z);
				activeModelObject.updateMatrixWorld(true);
			}
			appliedUpAxis = upAxis;
			appliedHideBackdrop = hideBackdrop;
		}
		function applyRuntimeSettings() {
			const s = settingsRef.current;
			if (appliedUpAxis !== s.upAxis || appliedHideBackdrop !== s.hideBackdrop) applyOrientationAndNormalize(s.upAxis, s.hideBackdrop);
			const bgHex = BACKGROUND_COLORS[s.background];
			if (scene.background instanceof Color) scene.background.setHex(bgHex);
			const isStudio = s.background === "studio";
			darkGridHelper.visible = s.showGrid && !isStudio;
			studioGridHelper.visible = s.showGrid && isStudio;
			const showLinesOnly = s.overlayMode !== "none" && s.linesOnly;
			const showFloorShadows = s.castFloorShadow && !s.flatRender && !showLinesOnly;
			keyLight.castShadow = !isSoftwareGl && s.castFloorShadow && !s.flatRender;
			floorShadowPlane.visible = showFloorShadows;
			floorShadowMat.opacity = isStudio ? .2 : .34;
			contactShadow.visible = showFloorShadows;
			contactShadow.material.opacity = isStudio ? .22 : .36;
			if (s.flatRender) {
				keyLight.intensity = 0;
				hemiLight.intensity = 0;
				rimLight.intensity = 0;
				scene.environment = null;
				lightGizmoGroup.visible = false;
				beamLine.visible = false;
			} else {
				scene.environment = envTexture;
				keyLight.intensity = s.lightIntensity;
				keyLight.color.set(s.lightColor);
				hemiLight.intensity = s.ambientIntensity;
				rimLight.intensity = s.ambientIntensity * .45;
				const pos = computeSphericalLightPosition(s.lightAzimuth, s.lightElevation, 1.65);
				keyLight.position.set(pos.x, pos.y + 1, pos.z);
				lightGizmoGroup.visible = s.showLightGizmo;
				beamLine.visible = s.showLightGizmo;
				if (s.showLightGizmo) {
					lightGizmoGroup.position.copy(keyLight.position);
					gizmoOrb.material.color.set(s.lightColor);
					const positions = beamGeo.attributes.position;
					positions.setXYZ(0, keyLight.position.x, keyLight.position.y, keyLight.position.z);
					positions.setXYZ(1, 0, 1, 0);
					positions.needsUpdate = true;
				}
			}
			visualController.applySettings(s);
			ensureLoopOrRender();
		}
		function resetCamera() {
			camera.position.set(2.85, 1.9, 3.5);
			controls.target.set(0, .78, 0);
			controls.update();
			requestRender();
		}
		function mountLoadedScene(root, newClips, meta) {
			if (mixer) {
				mixer.stopAllAction();
				mixer = null;
			}
			activeAction = null;
			if (activeModelObject) {
				visualController.disposeOverlays();
				modelRootHolder.remove(activeModelObject);
				disposeObject3D(activeModelObject);
				activeModelObject = null;
				activeRawGroup = null;
				backdropMeshes = [];
			}
			const allMeshes = [];
			const metrics = [];
			const tmpBox = new Box3();
			const tmpSize = new Vector3();
			root.updateMatrixWorld(true);
			root.traverse((obj) => {
				if (obj.isMesh) {
					const m = obj;
					m.castShadow = !isSoftwareGl;
					m.receiveShadow = !isSoftwareGl;
					tmpBox.setFromObject(m);
					tmpBox.getSize(tmpSize);
					const firstMat = Array.isArray(m.material) ? m.material[0] : m.material;
					metrics.push({
						index: allMeshes.length,
						diag: tmpSize.length(),
						name: firstMat?.name || m.name
					});
					allMeshes.push(m);
				}
			});
			const backdropIndices = detectEnclosingBackdropIndices(metrics);
			backdropMeshes = Array.from(backdropIndices).map((idx) => allMeshes[idx]);
			const pivot = new Group();
			pivot.add(root);
			activeModelObject = pivot;
			activeRawGroup = root;
			modelRootHolder.add(pivot);
			const suggestedAxis = meta.isOsgjsZUp ? "z-" : "y+";
			if (settingsRef.current.upAxis !== suggestedAxis) callbacksRef.current.onSuggestUpAxis(suggestedAxis);
			const counts = visualController.bindModel(root);
			applyOrientationAndNormalize(suggestedAxis, settingsRef.current.hideBackdrop);
			clips = newClips;
			activeClipIndex = 0;
			isPlaying = clips.length > 0;
			if (clips.length > 0) {
				mixer = new AnimationMixer(root);
				activeAction = mixer.clipAction(clips[0]);
				activeAction.play();
				mixer.update(0);
			}
			callbacksRef.current.onStatsChange({
				name: meta.name,
				author: meta.author,
				format: meta.format,
				meshCount: counts.meshCount,
				triangleCount: counts.triangleCount,
				textureCount: meta.textureCount,
				backdropCount: backdropMeshes.length,
				activeModelFile: meta.activeModelFile,
				availableModelFiles: meta.availableModelFiles
			});
			emitAnimationState(true);
			resetCamera();
			applyRuntimeSettings();
		}
		function loadDemoModel() {
			if (activeArchive) {
				activeArchive.dispose();
				activeArchive = null;
			}
			callbacksRef.current.onError(null);
			const demo = createProceduralDemoModel(renderer.capabilities.getMaxAnisotropy());
			mountLoadedScene(demo.root, demo.animations, {
				name: "Kinetic Astrolabe (Demo)",
				author: "Procedural PBR Rig",
				format: "PROCEDURAL",
				textureCount: demo.textureCount,
				activeModelFile: "demo-astrolabe",
				availableModelFiles: []
			});
		}
		async function loadFile(file) {
			callbacksRef.current.onError(null);
			callbacksRef.current.onLoadingChange(true, `Extracting ${file.name}...`);
			try {
				const archive = await extractModelArchive(file);
				if (activeArchive) activeArchive.dispose();
				activeArchive = archive;
				callbacksRef.current.onLoadingChange(true, `Parsing ${archive.candidates[0].path} and textures...`);
				const bundle = await loadModelFromArchive(archive, archive.candidates[0].path, renderer.capabilities.getMaxAnisotropy());
				mountLoadedScene(bundle.root, bundle.animations, bundle);
			} catch (err) {
				const msg = err instanceof Error ? err.message : "Failed to parse model archive.";
				callbacksRef.current.onError(msg);
			} finally {
				callbacksRef.current.onLoadingChange(false);
			}
		}
		async function selectArchiveModel(modelPath) {
			if (!activeArchive) return;
			callbacksRef.current.onError(null);
			callbacksRef.current.onLoadingChange(true, `Loading ${modelPath}...`);
			try {
				const bundle = await loadModelFromArchive(activeArchive, modelPath, renderer.capabilities.getMaxAnisotropy());
				mountLoadedScene(bundle.root, bundle.animations, bundle);
			} catch (err) {
				const msg = err instanceof Error ? err.message : "Failed to switch model file.";
				callbacksRef.current.onError(msg);
			} finally {
				callbacksRef.current.onLoadingChange(false);
			}
		}
		function setActiveClip(index) {
			if (!mixer || index < 0 || index >= clips.length) return;
			activeClipIndex = index;
			if (activeAction) activeAction.stop();
			activeAction = mixer.clipAction(clips[index]);
			activeAction.reset();
			activeAction.play();
			activeAction.paused = !isPlaying;
			mixer.update(0);
			emitAnimationState(true);
			ensureLoopOrRender();
		}
		function setPlaying(playing) {
			isPlaying = playing;
			if (activeAction) activeAction.paused = !playing;
			emitAnimationState(true);
			ensureLoopOrRender();
		}
		function seekAnimation(time) {
			if (!mixer || !activeAction) return;
			activeAction.time = time;
			const wasPaused = activeAction.paused;
			activeAction.paused = false;
			mixer.update(0);
			activeAction.paused = wasPaused;
			emitAnimationState(true);
			requestRender();
		}
		function setPlaybackSpeed(speed) {
			playbackSpeed = speed;
			emitAnimationState(true);
		}
		controls.addEventListener("change", () => {
			requestRender();
		});
		const handleResize = () => {
			if (!container || disposed) return;
			const w = Math.max(container.clientWidth, 1);
			const h = Math.max(container.clientHeight, 1);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
			anaglyph.setSize(w, h);
			visualController.setViewportSize(w, h);
			requestRender();
		};
		const resizeObserver = new ResizeObserver(handleResize);
		resizeObserver.observe(container);
		window.addEventListener("resize", handleResize);
		engineRef.current = {
			loadFile,
			selectArchiveModel,
			loadDemoModel,
			resetCamera,
			setActiveClip,
			setPlaying,
			seekAnimation,
			setPlaybackSpeed,
			applyRuntimeSettings
		};
		loadDemoModel();
		return () => {
			disposed = true;
			cancelAnimationFrame(frameId);
			clearTimeout(frameId);
			resizeObserver.disconnect();
			window.removeEventListener("resize", handleResize);
			renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
			renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
			if (activeArchive) activeArchive.dispose();
			if (activeModelObject) disposeObject3D(activeModelObject);
			visualController.dispose();
			darkGridHelper.geometry.dispose();
			darkGridHelper.material.dispose();
			studioGridHelper.geometry.dispose();
			studioGridHelper.material.dispose();
			floorShadowPlane.geometry.dispose();
			floorShadowMat.dispose();
			contactShadow.geometry.dispose();
			contactShadow.material.dispose();
			envTexture.dispose();
			contactShadowTex.dispose();
			anaglyph.dispose();
			controls.dispose();
			renderer.dispose();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		engineRef.current?.applyRuntimeSettings();
	}, [settings]);
	(0, import_react.useImperativeHandle)(ref, () => ({
		loadFile: (file) => engineRef.current?.loadFile(file) ?? Promise.resolve(),
		selectArchiveModel: (p) => engineRef.current?.selectArchiveModel(p) ?? Promise.resolve(),
		loadDemoModel: () => engineRef.current?.loadDemoModel(),
		resetCamera: () => engineRef.current?.resetCamera(),
		setActiveClip: (idx) => engineRef.current?.setActiveClip(idx),
		setPlaying: (playing) => engineRef.current?.setPlaying(playing),
		seekAnimation: (t) => engineRef.current?.seekAnimation(t),
		setPlaybackSpeed: (spd) => engineRef.current?.setPlaybackSpeed(spd)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 w-full h-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: mountRef,
			"data-testid": "viewport-canvas",
			className: "absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
		}), contextLost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `absolute inset-0 flex items-center justify-center z-20 p-6 ${settings.uiTheme === "light" ? "bg-neutral-100/95" : "bg-[#141414]/95"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `max-w-sm text-center border rounded-none p-6 ${settings.uiTheme === "light" ? "border-[#cccccc] bg-white" : "border-[#383838] bg-[#1f1f1f]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: `text-base font-semibold ${settings.uiTheme === "light" ? "text-neutral-900" : "text-neutral-100"}`,
					children: "WebGL Context Paused"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `mt-2 text-sm ${settings.uiTheme === "light" ? "text-neutral-600" : "text-neutral-400"}`,
					children: "Graphics context was interrupted. Reload or upload your model again to resume 3D rendering."
				})]
			})
		})]
	});
});
// src/components/TopBar.tsx
function TopBar({ uiTheme, onToggleTheme, onFileSelected, isLoading }) {
	const fileInputRef = (0, import_react.useRef)(null);
	const handleInputChange = (e) => {
		const file = e.target.files?.[0];
		if (file) onFileSelected(file);
		e.target.value = "";
	};
	const isLight = uiTheme === "light";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `relative z-20 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-2 border-b ${isLight ? "bg-[#f3f3f3] border-[#d0d0d0] text-neutral-900" : "bg-[#1f1f1f] border-[#383838] text-neutral-100"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "https://github.com/seryi882/sketchfab-downloader-extension",
					target: "_blank",
					rel: "noopener noreferrer",
					className: `inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b border-transparent focus-visible:outline-1 focus-visible:outline-[#0078d4] ${isLight ? "text-[#0078d4] hover:text-[#005a9e] hover:border-[#0078d4]" : "text-[#60a5fa] hover:text-[#93c5fd] hover:border-[#60a5fa]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download models with this" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
						className: "w-3 h-3 shrink-0",
						"aria-hidden": "true"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-self-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileInputRef,
					type: "file",
					"data-testid": "zip-file-input",
					"aria-label": "Upload 3D model zip or mesh file",
					accept: ".zip,.glb,.gltf,.fbx,.obj,.dae,.ply,.stl",
					onChange: handleInputChange,
					className: "sr-only"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: isLoading,
					onClick: () => fileInputRef.current?.click(),
					className: "inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-white bg-[#0078d4] hover:bg-[#198ae0] disabled:opacity-50 rounded-none border border-[#1a88dc] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-[#0078d4]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
						className: "w-3.5 h-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLoading ? "Loading..." : "Upload Model Zip" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center justify-self-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onToggleTheme,
					"aria-pressed": isLight,
					"aria-label": isLight ? "Switch to dark mode" : "Switch to light mode",
					className: `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-none border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${isLight ? "bg-white hover:bg-neutral-100 text-neutral-800 border-[#cccccc]" : "bg-[#171717] hover:bg-[#2b2b2b] text-neutral-200 border-[#383838]"}`,
					children: [isLight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
						className: "w-3.5 h-3.5 text-neutral-700",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
						className: "w-3.5 h-3.5 text-amber-400",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLight ? "Dark Mode" : "Light Mode" })]
				})
			})
		]
	});
}
// src/components/ControlDock.tsx
var MATERIAL_SWATCHES = [
	"#e2e8f0",
	"#2196f3",
	"#f59e0b",
	"#f43f5e",
	"#10b981",
	"#a78bfa"
];
var LIGHT_PRESETS = [
	{
		label: "Front Key",
		azimuth: 42,
		elevation: 48
	},
	{
		label: "Side Rim",
		azimuth: 120,
		elevation: 25
	},
	{
		label: "Backlight",
		azimuth: 195,
		elevation: 32
	},
	{
		label: "Top Zenith",
		azimuth: 0,
		elevation: 82
	}
];
function InspectorCheckbox({ checked, disabled = false, onChange, label, isLight, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: `inline-flex items-center gap-2 select-none ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				checked,
				disabled,
				onChange: (e) => onChange(e.target.checked),
				className: "peer sr-only"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: `w-[14px] h-[14px] shrink-0 inline-flex items-center justify-center rounded-none border transition-colors peer-focus-visible:outline-1 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-[#0078d4] ${checked ? "bg-[#0078d4] border-[#0078d4] text-white" : isLight ? "bg-white border-[#8a8a8a]" : "bg-[#171717] border-[#525252]"}`,
				children: checked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "leading-none",
				children: label
			})
		]
	});
}
function ControlDock({ settings, backdropCount, onUpdate, onResetSettings, animation, onSelectClip, onTogglePlay, onSeekAnimation, onSetSpeed }) {
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("topology");
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;
			if (e.key === "h" || e.key === "H") setCollapsed((prev) => !prev);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);
	const hasAnimations = animation.clips.length > 0;
	const isLight = settings.uiTheme === "light";
	const dockBg = isLight ? "bg-[#f3f3f3] border-[#cccccc]" : "bg-[#1f1f1f] border-[#383838]";
	const stripBg = isLight ? "bg-[#e6e6e6] border-[#cccccc]" : "bg-[#171717] border-[#383838]";
	const subSurface = isLight ? "bg-white border-[#cccccc]" : "bg-[#171717] border-[#383838]";
	const gridDividers = isLight ? "md:divide-[#d4d4d4]" : "md:divide-[#323232]";
	const headingText = isLight ? "text-neutral-800" : "text-neutral-200";
	const labelText = isLight ? "text-neutral-600" : "text-neutral-400";
	const valText = isLight ? "text-neutral-900" : "text-neutral-200";
	const accentText = isLight ? "text-[#0078d4]" : "text-[#60a5fa]";
	const inactiveBtn = isLight ? "text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100" : "text-neutral-400 hover:text-neutral-100 hover:bg-[#2b2b2b]";
	const actionBtn = isLight ? "text-neutral-700 hover:text-neutral-950 bg-white hover:bg-neutral-100 border-[#cccccc]" : "text-neutral-300 hover:text-white bg-[#1f1f1f] hover:bg-[#2b2b2b] border-[#383838]";
	if (collapsed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-0 left-1/2 -translate-x-1/2 z-20 w-[min(960px,98vw)] flex justify-end pointer-events-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center pointer-events-auto",
			children: [hasAnimations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onTogglePlay(!animation.isPlaying),
				"aria-label": animation.isPlaying ? "Pause animation" : "Play animation",
				className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-b-0 border-r-0 rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${actionBtn}`,
				children: [animation.isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: animation.isPlaying ? "Pause" : "Play" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCollapsed(false),
				className: `inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold border border-b-0 rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${dockBg} ${headingText}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, {
					className: "w-3.5 h-3.5 text-[#0078d4]",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Show Controls" })]
			})]
		})
	});
	const isOverlayOff = settings.overlayMode === "none";
	const isWireframe = settings.overlayMode === "wireframe";
	const isContour = settings.overlayMode === "contour";
	const isTiltDisabled = !isContour || settings.contourAxis !== "tilted" && settings.contourAxis !== "surface";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "3D render inspector controls",
		className: `fixed bottom-0 left-1/2 -translate-x-1/2 z-20 w-[min(960px,98vw)] border border-b-0 rounded-none overflow-hidden ${dockBg}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-3.5 py-2.5",
			children: [
				activeTab === "topology" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid grid-cols-1 md:grid-cols-3 gap-y-3 md:gap-0 md:divide-x items-start ${gridDividers}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[11px] font-medium ${headingText}`,
										children: "Surface Overlay"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `grid grid-cols-3 border rounded-none ${subSurface}`,
										children: [
											{
												id: "none",
												label: "Off"
											},
											{
												id: "wireframe",
												label: "Wireframe"
											},
											{
												id: "contour",
												label: "Contour"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": settings.overlayMode === opt.id,
											onClick: () => onUpdate({ overlayMode: opt.id }),
											className: `px-2 py-1 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${settings.overlayMode === opt.id ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
											children: opt.label
										}, opt.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: !isWireframe ? "opacity-45" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] leading-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "wireframe-density",
											className: `font-medium ${headingText}`,
											children: "Wireframe Density"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${accentText}`,
											children: [Math.round(settings.wireframeDensity * 100), "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "wireframe-density",
										type: "range",
										min: .05,
										max: 1,
										step: .05,
										disabled: !isWireframe,
										value: settings.wireframeDensity,
										onChange: (e) => onUpdate({ wireframeDensity: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: !isContour ? "opacity-45" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] leading-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "contour-density",
											className: `font-medium ${headingText}`,
											children: "Contour Density"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${accentText}`,
											children: settings.contourDensity
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "contour-density",
										type: "range",
										min: 4,
										max: 80,
										step: 1,
										disabled: !isContour,
										value: settings.contourDensity,
										onChange: (e) => onUpdate({ contourDensity: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: isOverlayOff ? "opacity-45" : "",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] leading-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "line-thickness",
											className: `font-medium ${headingText}`,
											children: "Line Thickness"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${accentText}`,
											children: [settings.lineThickness.toFixed(1), "px"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "line-thickness",
										type: "range",
										min: .5,
										max: 4,
										step: .1,
										disabled: isOverlayOff,
										value: settings.lineThickness,
										onChange: (e) => onUpdate({ lineThickness: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `space-y-0.5 ${!isContour ? "opacity-45" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[11px] ${labelText}`,
										children: "Direction"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `grid grid-cols-7 border rounded-none ${subSurface}`,
										children: [
											{
												id: "auto",
												label: "Auto"
											},
											{
												id: "tilted",
												label: "Tilt"
											},
											{
												id: "surface",
												label: "Surf"
											},
											{
												id: "y",
												label: "Y"
											},
											{
												id: "x",
												label: "X"
											},
											{
												id: "z",
												label: "Z"
											},
											{
												id: "grid",
												label: "3D"
											}
										].map((ax) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: !isContour,
											"aria-pressed": settings.contourAxis === ax.id,
											onClick: () => onUpdate({ contourAxis: ax.id }),
											className: `px-1 py-0.5 text-[11px] font-mono-tabular rounded-none transition-colors whitespace-nowrap disabled:cursor-not-allowed ${settings.contourAxis === ax.id ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
											children: ax.label
										}, ax.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `grid grid-cols-2 gap-3 ${isTiltDisabled ? "opacity-45" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "contour-pitch",
											children: "Tilt Pitch"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${valText}`,
											children: [settings.contourTiltPitch, "°"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "contour-pitch",
										type: "range",
										min: -90,
										max: 90,
										step: 1,
										disabled: isTiltDisabled,
										value: settings.contourTiltPitch,
										onChange: (e) => onUpdate({ contourTiltPitch: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "contour-azimuth",
											children: "Tilt Azimuth"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${valText}`,
											children: [settings.contourTiltAzimuth, "°"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "contour-azimuth",
										type: "range",
										min: 0,
										max: 360,
										step: 1,
										disabled: isTiltDisabled,
										value: settings.contourTiltAzimuth,
										onChange: (e) => onUpdate({ contourTiltAzimuth: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `space-y-2 md:px-4 first:md:pl-0 last:md:pr-0 ${isOverlayOff ? "opacity-45" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "line-color",
									className: `block text-[11px] font-medium ${headingText}`,
									children: "Line Color"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "line-color",
										type: "color",
										disabled: isOverlayOff,
										value: settings.lineColor,
										onChange: (e) => onUpdate({ lineColor: e.target.value }),
										className: `w-7 h-6 rounded-none border bg-transparent cursor-pointer disabled:cursor-not-allowed ${isLight ? "border-[#cccccc]" : "border-[#383838]"}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5",
										children: [
											"#2196f3",
											"#f8fafc",
											"#fbbf24",
											"#34d399",
											"#fb7185"
										].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isOverlayOff,
											"aria-label": `Set line color ${c}`,
											onClick: () => onUpdate({ lineColor: c }),
											style: { backgroundColor: c },
											className: `w-5 h-5 rounded-none border cursor-pointer disabled:cursor-not-allowed ${settings.lineColor.toLowerCase() === c ? isLight ? "border-2 border-neutral-900" : "border-2 border-white" : isLight ? "border-[#cccccc]" : "border-[#383838]"}`
										}, c))
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
								checked: settings.linesOnly,
								disabled: isOverlayOff,
								onChange: (checked) => onUpdate({ linesOnly: checked }),
								label: "Lines only",
								isLight,
								className: `text-xs ${headingText}`
							})]
						})
					]
				}),
				activeTab === "material" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid grid-cols-1 md:grid-cols-3 gap-y-3 md:gap-0 md:divide-x items-start ${gridDividers}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `block text-[11px] font-medium ${headingText}`,
									children: "Material Color"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `grid grid-cols-3 border rounded-none ${subSurface}`,
									children: [
										{
											id: "original",
											label: "Texture"
										},
										{
											id: "tint",
											label: "Tint"
										},
										{
											id: "solid",
											label: "Solid"
										}
									].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": settings.colorMode === mode.id,
										onClick: () => onUpdate({ colorMode: mode.id }),
										className: `px-2 py-1 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${settings.colorMode === mode.id ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
										children: mode.label
									}, mode.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 pt-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "material-color",
											className: "sr-only",
											children: "Material Color"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "material-color",
											type: "color",
											value: settings.materialColor,
											onChange: (e) => {
												const patch = { materialColor: e.target.value };
												if (settings.colorMode === "original") patch.colorMode = "tint";
												onUpdate(patch);
											},
											className: `w-7 h-6 rounded-none border bg-transparent cursor-pointer ${isLight ? "border-[#cccccc]" : "border-[#383838]"}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1.5",
											children: MATERIAL_SWATCHES.map((hex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": `Set material color ${hex}`,
												onClick: () => {
													const patch = { materialColor: hex };
													if (settings.colorMode === "original") patch.colorMode = "tint";
													onUpdate(patch);
												},
												style: { backgroundColor: hex },
												className: `w-5 h-5 rounded-none border cursor-pointer ${settings.materialColor.toLowerCase() === hex ? isLight ? "border-2 border-neutral-900" : "border-2 border-white" : isLight ? "border-[#cccccc]" : "border-[#383838]"}`
											}, hex))
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] leading-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "material-alpha",
									className: `font-medium ${headingText}`,
									children: "Material Alpha"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-mono-tabular ${accentText}`,
									children: [Math.round(settings.alpha * 100), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "material-alpha",
								type: "range",
								min: .05,
								max: 1,
								step: .01,
								value: settings.alpha,
								onChange: (e) => onUpdate({ alpha: Number(e.target.value) }),
								className: "inspector-slider w-full"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `block text-[11px] font-medium ${headingText}`,
								children: "Normal Direction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid grid-cols-3 border rounded-none ${subSurface}`,
								children: [
									{
										id: "off",
										label: "Off"
									},
									{
										id: "world",
										label: "World XYZ"
									},
									{
										id: "view",
										label: "View Space"
									}
								].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": settings.normalColorMode === mode.id,
									onClick: () => onUpdate({ normalColorMode: mode.id }),
									className: `px-2 py-1 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${settings.normalColorMode === mode.id ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
									children: mode.label
								}, mode.id))
							})]
						})
					]
				}),
				activeTab === "lighting" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid grid-cols-1 md:grid-cols-3 gap-y-3 md:gap-0 md:divide-x items-start ${gridDividers}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-medium ${headingText}`,
										children: "Surface Reflectivity"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
										checked: settings.overridePbr,
										onChange: (checked) => onUpdate({ overridePbr: checked }),
										label: "Override",
										isLight,
										className: `text-[11px] ${headingText}`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "pbr-roughness",
											children: "Roughness"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.roughness.toFixed(2)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "pbr-roughness",
										type: "range",
										min: 0,
										max: 1,
										step: .02,
										value: settings.roughness,
										onChange: (e) => onUpdate({
											roughness: Number(e.target.value),
											overridePbr: true
										}),
										className: "inspector-slider w-full"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "pbr-metalness",
											children: "Metalness"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.metalness.toFixed(2)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "pbr-metalness",
										type: "range",
										min: 0,
										max: 1,
										step: .02,
										value: settings.metalness,
										onChange: (e) => onUpdate({
											metalness: Number(e.target.value),
											overridePbr: true
										}),
										className: "inspector-slider w-full"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "pbr-env",
											children: "Env Reflect"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.envIntensity.toFixed(1)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "pbr-env",
										type: "range",
										min: 0,
										max: 2.5,
										step: .1,
										value: settings.envIntensity,
										onChange: (e) => onUpdate({ envIntensity: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "pbr-clearcoat",
											children: "Clearcoat"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.clearcoat.toFixed(2)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "pbr-clearcoat",
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: settings.clearcoat,
										onChange: (e) => onUpdate({
											clearcoat: Number(e.target.value),
											overridePbr: true
										}),
										className: "inspector-slider w-full"
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-medium ${headingText}`,
										children: "Light Placement"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
										checked: settings.showLightGizmo,
										disabled: settings.flatRender,
										onChange: (checked) => onUpdate({ showLightGizmo: checked }),
										label: "Show Marker",
										isLight,
										className: `text-[11px] ${headingText}`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "light-azimuth",
											children: "Azimuth"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${valText}`,
											children: [settings.lightAzimuth, "°"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "light-azimuth",
										type: "range",
										min: 0,
										max: 360,
										step: 1,
										disabled: settings.flatRender,
										value: settings.lightAzimuth,
										onChange: (e) => onUpdate({ lightAzimuth: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "light-elevation",
											children: "Elevation"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono-tabular ${valText}`,
											children: [settings.lightElevation, "°"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "light-elevation",
										type: "range",
										min: -80,
										max: 85,
										step: 1,
										disabled: settings.flatRender,
										value: settings.lightElevation,
										onChange: (e) => onUpdate({ lightElevation: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1 pt-0.5",
									children: LIGHT_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: settings.flatRender,
										onClick: () => onUpdate({
											lightAzimuth: preset.azimuth,
											lightElevation: preset.elevation
										}),
										className: `px-2 py-0.5 text-[11px] disabled:opacity-40 rounded-none border whitespace-nowrap cursor-pointer ${actionBtn}`,
										children: preset.label
									}, preset.label))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11px] font-medium ${headingText}`,
										children: "Lighting Mode"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `grid grid-cols-2 border rounded-none ${subSurface}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": !settings.flatRender,
											onClick: () => onUpdate({ flatRender: false }),
											className: `px-2.5 py-0.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${!settings.flatRender ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
											children: "Light"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": settings.flatRender,
											onClick: () => onUpdate({ flatRender: true }),
											className: `px-2.5 py-0.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${settings.flatRender ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
											children: "Flat"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "light-intensity",
											children: "Key Light"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.lightIntensity.toFixed(1)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "light-intensity",
										type: "range",
										min: 0,
										max: 4,
										step: .1,
										disabled: settings.flatRender,
										value: settings.lightIntensity,
										onChange: (e) => onUpdate({ lightIntensity: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex justify-between text-[11px] leading-none ${labelText}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "ambient-intensity",
											children: "Ambient / Fill"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular ${valText}`,
											children: settings.ambientIntensity.toFixed(2)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "ambient-intensity",
										type: "range",
										min: 0,
										max: 2,
										step: .05,
										disabled: settings.flatRender,
										value: settings.ambientIntensity,
										onChange: (e) => onUpdate({ ambientIntensity: Number(e.target.value) }),
										className: "inspector-slider w-full"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
										checked: settings.castFloorShadow,
										disabled: settings.flatRender,
										onChange: (checked) => onUpdate({ castFloorShadow: checked }),
										label: "Cast Floor Shadows",
										isLight,
										className: `text-[11px] ${headingText}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "light-color",
											className: `text-[11px] ${labelText}`,
											children: "Tint"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "light-color",
											type: "color",
											disabled: settings.flatRender,
											value: settings.lightColor,
											onChange: (e) => onUpdate({ lightColor: e.target.value }),
											className: `w-7 h-5 rounded-none border bg-transparent cursor-pointer disabled:opacity-40 ${isLight ? "border-[#cccccc]" : "border-[#383838]"}`
										})]
									})]
								})
							]
						})
					]
				}),
				activeTab === "stereo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid grid-cols-1 md:grid-cols-3 gap-y-3 md:gap-0 md:divide-x items-start ${gridDividers}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[11px] font-medium ${headingText}`,
									children: "Anaglyph 3D"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "group",
									"aria-label": "Anaglyph 3D",
									className: `grid grid-cols-2 border rounded-none ${subSurface}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": !settings.anaglyphEnabled,
										onClick: () => onUpdate({ anaglyphEnabled: false }),
										className: `px-2.5 py-0.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${!settings.anaglyphEnabled ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
										children: "OFF"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": settings.anaglyphEnabled,
										onClick: () => onUpdate({ anaglyphEnabled: true }),
										className: `px-2.5 py-0.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap cursor-pointer ${settings.anaglyphEnabled ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
										children: "ON"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex justify-between text-[11px] leading-none ${labelText}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "eye-separation",
									children: "Eye Separation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-mono-tabular ${accentText}`,
									children: [(settings.anaglyphEyeSep * 1e3).toFixed(0), " mm"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "eye-separation",
								type: "range",
								min: .01,
								max: .25,
								step: .005,
								value: settings.anaglyphEyeSep,
								onChange: (e) => onUpdate({
									anaglyphEyeSep: Number(e.target.value),
									anaglyphEnabled: true
								}),
								className: "inspector-slider w-full"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `block text-[11px] font-medium ${headingText}`,
								children: "Subject Visibility"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
								checked: settings.hideBackdrop,
								onChange: (checked) => onUpdate({ hideBackdrop: checked }),
								label: `Isolate Subject${backdropCount > 0 ? ` (${backdropCount})` : ""}`,
								isLight,
								className: `text-xs ${headingText}`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `block text-[11px] font-medium ${headingText}`,
								children: "Stage Helpers"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
									checked: settings.autoRotate,
									onChange: (checked) => onUpdate({ autoRotate: checked }),
									label: "Auto-Turntable Spin",
									isLight,
									className: `text-xs ${headingText}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
									checked: settings.showGrid,
									onChange: (checked) => onUpdate({ showGrid: checked }),
									label: "Floor Grid",
									isLight,
									className: `text-xs ${headingText}`
								})]
							})]
						})
					]
				}),
				activeTab === "animation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: !hasAnimations ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-xs py-1 ${labelText}`,
					children: "No animation clips found in this model."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `grid grid-cols-1 md:grid-cols-3 gap-y-3 md:gap-0 md:divide-x items-center ${gridDividers}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onTogglePlay(!animation.isPlaying),
									className: "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0078d4] hover:bg-[#198ae0] rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer",
									children: [animation.isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: animation.isPlaying ? "Pause" : "Play" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "clip-select",
									className: "sr-only",
									children: "Animation Clip"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "clip-select",
									value: animation.activeClipIndex,
									onChange: (e) => onSelectClip(Number(e.target.value)),
									className: `flex-1 min-w-0 px-2 py-1.5 text-xs border rounded-none focus:outline-none focus:border-[#0078d4] ${subSurface} ${valText}`,
									children: animation.clips.map((clip) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: clip.index,
										children: [
											clip.name,
											" (",
											clip.duration.toFixed(1),
											"s)"
										]
									}, clip.index))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex justify-between text-[11px] leading-none ${labelText}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "anim-scrubber",
									children: "Timeline"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-mono-tabular ${valText}`,
									children: [
										animation.currentTime.toFixed(2),
										"s / ",
										animation.duration.toFixed(2),
										"s"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "anim-scrubber",
								type: "range",
								min: 0,
								max: Math.max(animation.duration, .01),
								step: .01,
								value: animation.currentTime,
								onChange: (e) => onSeekAnimation(Number(e.target.value)),
								className: "inspector-slider w-full"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 md:px-4 first:md:pl-0 last:md:pr-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[11px] ${labelText}`,
								children: "Speed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex items-center border rounded-none ${subSurface}`,
								children: [
									.25,
									.5,
									1,
									1.5,
									2
								].map((spd) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onSetSpeed(spd),
									className: `px-2 py-1 text-xs font-mono-tabular rounded-none transition-colors cursor-pointer ${animation.speed === spd ? "bg-[#0078d4] text-white font-semibold" : inactiveBtn}`,
									children: [spd, "x"]
								}, spd))
							})]
						})
					]
				}) })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center justify-between gap-3 px-2 border-t ${stripBg}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "tablist",
				"aria-label": "Render options",
				className: "flex items-stretch overflow-x-auto",
				children: [
					{
						id: "topology",
						label: "Wireframe & Contour"
					},
					{
						id: "material",
						label: "Material & Normals"
					},
					{
						id: "lighting",
						label: "Reflectivity & Light"
					},
					{
						id: "stereo",
						label: "Anaglyph & Scene"
					},
					{
						id: "animation",
						label: hasAnimations ? `Animation (${animation.clips.length})` : "Animation"
					}
				].map((tab) => {
					const active = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						role: "tab",
						type: "button",
						"aria-selected": active,
						onClick: () => setActiveTab(tab.id),
						className: `px-3 py-1.5 text-xs font-medium rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer border-t-2 focus-visible:outline-1 focus-visible:outline-[#0078d4] ${active ? isLight ? "bg-[#f3f3f3] text-neutral-950 border-[#0078d4] -mt-px font-semibold" : "bg-[#1f1f1f] text-white border-[#2196f3] -mt-px" : isLight ? "text-neutral-600 hover:text-neutral-950 hover:bg-[#f3f3f3]/60 border-transparent" : "text-neutral-400 hover:text-neutral-100 hover:bg-[#1f1f1f]/60 border-transparent"}`,
						children: tab.label
					}, tab.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 shrink-0 pr-1",
				children: [
					hasAnimations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onTogglePlay(!animation.isPlaying),
						"aria-label": animation.isPlaying ? "Pause animation" : "Play animation",
						className: `inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${actionBtn}`,
						children: [animation.isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: animation.isPlaying ? "Pause" : "Play"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onResetSettings,
						"aria-label": "Reset render settings",
						className: `inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${actionBtn}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
							className: "w-3 h-3",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden md:inline",
							children: "Reset"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCollapsed(true),
						"aria-label": "Hide controls",
						className: `inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${actionBtn}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Hide"
						})]
					})
				]
			})]
		})]
	});
}
// src/App.tsx
var UP_AXIS_OPTIONS = [
	{
		id: "y+",
		label: "+Y"
	},
	{
		id: "y-",
		label: "-Y"
	},
	{
		id: "z+",
		label: "+Z"
	},
	{
		id: "z-",
		label: "-Z"
	}
];
var BACKDROP_OPTIONS = [
	{
		id: "obsidian",
		label: "Obsidian",
		base: "#141414",
		pattern: "dots"
	},
	{
		id: "graphite",
		label: "Graphite",
		base: "#262626",
		pattern: "hatch"
	},
	{
		id: "studio",
		label: "Studio Light",
		base: "#e5e7eb",
		pattern: "studio"
	},
	{
		id: "blueprint",
		label: "Blueprint",
		base: "#0b192c",
		pattern: "blueprint"
	}
];
function BackdropPatternTile({ id, base, pattern }) {
	const patId = `bg-pat-${id}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "24",
		height: "18",
		viewBox: "0 0 24 18",
		className: "block w-6 h-[18px]",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
				pattern === "dots" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: patId,
					width: "6",
					height: "6",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "6",
						height: "6",
						fill: base
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "3",
						cy: "3",
						r: "0.9",
						fill: "#3a3a3a"
					})]
				}),
				pattern === "hatch" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: patId,
					width: "6",
					height: "6",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "6",
						height: "6",
						fill: base
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 6L6 0M-1 1L1 -1M5 7L7 5",
						stroke: "#454545",
						strokeWidth: "1"
					})]
				}),
				pattern === "studio" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: patId,
					width: "6",
					height: "6",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "6",
						height: "6",
						fill: base
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M6 0H0V6",
						fill: "none",
						stroke: "#c7ccd1",
						strokeWidth: "0.7"
					})]
				}),
				pattern === "blueprint" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
					id: patId,
					width: "6",
					height: "6",
					patternUnits: "userSpaceOnUse",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "6",
						height: "6",
						fill: base
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M6 0H0V6",
						fill: "none",
						stroke: "#2563a6",
						strokeWidth: "0.85"
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "24",
				height: "18",
				fill: `url(#${patId})`
			}),
			pattern === "studio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "0",
				y: "13",
				width: "24",
				height: "5",
				fill: "#d1d5db",
				fillOpacity: "0.65"
			}),
			pattern === "blueprint" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 9H24M12 0V18",
				stroke: "#38bdf8",
				strokeOpacity: "0.45",
				strokeWidth: "0.7"
			})
		]
	});
}
function App() {
	const viewportRef = (0, import_react.useRef)(null);
	const [settings, setSettings] = (0, import_react.useState)(() => createInitialViewerSettings());
	const [stats, setStats] = (0, import_react.useState)({
		name: "Kinetic Astrolabe (Demo)",
		author: "Procedural PBR Rig",
		format: "PROCEDURAL",
		meshCount: 0,
		triangleCount: 0,
		textureCount: 0,
		backdropCount: 0,
		availableModelFiles: [],
		activeModelFile: ""
	});
	const [animation, setAnimation] = (0, import_react.useState)({
		clips: [],
		activeClipIndex: 0,
		isPlaying: false,
		currentTime: 0,
		duration: 0,
		speed: 1
	});
	const [loading, setLoading] = (0, import_react.useState)({
		active: false,
		message: ""
	});
	const [error, setError] = (0, import_react.useState)(null);
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const updateSettings = (0, import_react.useCallback)((patch) => {
		setSettings((prev) => ({
			...prev,
			...patch
		}));
	}, []);
	const handleToggleTheme = (0, import_react.useCallback)(() => {
		setSettings((prev) => {
			const nextTheme = prev.uiTheme === "dark" ? "light" : "dark";
			const nextBg = nextTheme === "light" && prev.background === "obsidian" ? "studio" : nextTheme === "dark" && prev.background === "studio" ? "obsidian" : prev.background;
			saveUiTheme(nextTheme);
			saveBackground(nextBg);
			return {
				...prev,
				uiTheme: nextTheme,
				background: nextBg
			};
		});
	}, []);
	const handleResetSettings = (0, import_react.useCallback)(() => {
		setSettings((prev) => resetViewerSettingsPreservingTheme(prev));
	}, []);
	const handleFile = (0, import_react.useCallback)((file) => {
		viewportRef.current?.loadFile(file);
	}, []);
	const handleDragOver = (e) => {
		e.preventDefault();
		if (!isDragging) setIsDragging(true);
	};
	const handleDragLeave = (e) => {
		e.preventDefault();
		if (e.currentTarget.contains(e.relatedTarget)) return;
		setIsDragging(false);
	};
	const handleDrop = (e) => {
		e.preventDefault();
		setIsDragging(false);
		const file = e.dataTransfer.files?.[0];
		if (file) handleFile(file);
	};
	(0, import_react.useEffect)(() => {
		saveUiTheme(settings.uiTheme);
		saveBackground(settings.background);
		document.documentElement.dataset.uiTheme = settings.uiTheme;
		document.body.dataset.modelName = stats.name;
		document.body.dataset.overlayMode = settings.overlayMode;
		document.body.dataset.normalMode = settings.normalColorMode;
		document.body.dataset.anaglyph = String(settings.anaglyphEnabled);
		document.body.dataset.flatRender = String(settings.flatRender);
	}, [stats.name, settings]);
	const isLightUi = settings.uiTheme === "light";
	const isLightBackdrop = settings.background === "studio";
	const topControlSurface = isLightUi ? "bg-[#f3f3f3] text-neutral-800 border-[#cccccc]" : "bg-[#1f1f1f] text-neutral-200 border-[#383838]";
	const topControlSubLabel = isLightUi ? "text-neutral-600" : "text-neutral-400";
	const inactiveMiniBtn = isLightUi ? "text-neutral-700 hover:text-neutral-950 hover:bg-[#e5e5e5]" : "text-neutral-300 hover:text-white hover:bg-[#2c2c2c]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onDragOver: handleDragOver,
		onDragLeave: handleDragLeave,
		onDrop: handleDrop,
		className: `relative w-screen h-screen overflow-hidden select-none ${isLightUi ? "bg-[#e6e6e6]" : "bg-[#141414]"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {
			uiTheme: settings.uiTheme,
			onToggleTheme: handleToggleTheme,
			onFileSelected: handleFile,
			isLoading: loading.active
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full h-[calc(100vh-45px)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewportCanvas, {
					ref: viewportRef,
					settings,
					onStatsChange: setStats,
					onAnimationChange: setAnimation,
					onLoadingChange: (active, message) => setLoading({
						active,
						message: message ?? "Loading model..."
					}),
					onError: setError,
					onSuggestUpAxis: (axis) => updateSettings({ upAxis: axis })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `pointer-events-none absolute top-3.5 left-5 z-10 max-w-[min(600px,62vw)] ${isLightBackdrop ? "text-neutral-900" : "text-neutral-100"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-x-3 gap-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm font-semibold tracking-tight",
							children: stats.name
						}), stats.availableModelFiles.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "Select model file inside archive",
							value: stats.activeModelFile,
							onChange: (e) => viewportRef.current?.selectArchiveModel(e.target.value),
							className: `pointer-events-auto px-2 py-0.5 text-xs font-mono-tabular border rounded-none cursor-pointer focus:outline-none focus:border-[#0078d4] ${isLightUi ? "bg-white text-neutral-900 border-[#cccccc]" : "bg-[#1f1f1f] text-neutral-200 border-[#383838]"}`,
							children: stats.availableModelFiles.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: file,
								children: file
							}, file))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono-tabular ${isLightBackdrop ? "text-neutral-600" : "text-neutral-400"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: stats.format }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stats.meshCount, " meshes"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stats.triangleCount.toLocaleString(), " tris"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [stats.textureCount, " textures"] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-3.5 right-5 z-10 flex flex-col items-end gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => viewportRef.current?.resetCamera(),
						className: `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-none border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-1 focus-visible:outline-[#0078d4] ${isLightUi ? "bg-[#f3f3f3] hover:bg-white text-neutral-800 border-[#cccccc]" : "bg-[#1f1f1f] hover:bg-[#2b2b2b] text-neutral-200 border-[#383838]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
							className: "w-3.5 h-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset Camera" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-stretch gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "group",
								"aria-label": "Model up axis",
								className: `flex items-center justify-between border rounded-none ${topControlSurface}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-8 text-center text-[11px] font-semibold tracking-wide shrink-0 ${topControlSubLabel}`,
									children: "UP:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `grid grid-cols-4 flex-1 border-l ${isLightUi ? "border-[#cccccc]" : "border-[#383838]"}`,
									children: UP_AXIS_OPTIONS.map((ax) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": settings.upAxis === ax.id,
										onClick: () => updateSettings({ upAxis: ax.id }),
										className: `px-2 py-1 text-[11px] font-mono-tabular rounded-none transition-colors cursor-pointer whitespace-nowrap text-center ${settings.upAxis === ax.id ? "bg-[#0078d4] text-white font-semibold" : inactiveMiniBtn}`,
										children: ax.label
									}, ax.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "group",
								"aria-label": "Stage backdrop",
								className: `flex items-center justify-between border rounded-none ${topControlSurface}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-8 text-center text-[11px] font-semibold tracking-wide shrink-0 ${topControlSubLabel}`,
									children: "BG:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex flex-1 items-center justify-between gap-1 p-1 border-l ${isLightUi ? "border-[#cccccc]" : "border-[#383838]"}`,
									children: BACKDROP_OPTIONS.map((bg) => {
										const active = settings.background === bg.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-pressed": active,
											"aria-label": `${bg.label} stage backdrop`,
											title: bg.label,
											onClick: () => updateSettings({ background: bg.id }),
											className: `p-0 rounded-none border transition-colors cursor-pointer ${active ? "border-[#0078d4] outline-1 outline-[#0078d4]" : isLightUi ? "border-[#bdbdbd] hover:border-[#666666]" : "border-[#3f3f3f] hover:border-[#737373]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackdropPatternTile, {
												id: bg.id,
												base: bg.base,
												pattern: bg.pattern
											})
										}, bg.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex items-center border rounded-none px-2.5 py-1.5 ${topControlSurface}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectorCheckbox, {
									checked: settings.showGrid,
									onChange: (checked) => updateSettings({ showGrid: checked }),
									label: "Floor Grid",
									isLight: isLightUi,
									className: `text-xs font-medium w-full ${isLightUi ? "text-neutral-800" : "text-neutral-200"}`
								})
							})
						]
					})]
				}),
				loading.active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					className: `absolute top-14 left-1/2 -translate-x-1/2 z-30 px-4 py-2 text-xs font-medium border border-[#0078d4] rounded-none ${isLightUi ? "bg-white text-neutral-900" : "bg-[#1f1f1f] text-neutral-100"}`,
					children: loading.message
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "absolute top-14 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-rose-200 bg-[#2b1418] border border-rose-500 rounded-none max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setError(null),
						className: "text-rose-300 hover:text-white underline shrink-0 cursor-pointer",
						children: "Dismiss"
					})]
				}),
				isDragging && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `absolute inset-0 z-40 flex items-center justify-center border-2 border-dashed border-[#0078d4] m-4 rounded-none ${isLightUi ? "bg-white/90" : "bg-[#141414]/90"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-semibold text-[#0078d4]",
							children: "Drop 3D Model Zip to Inspect"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs ${isLightUi ? "text-neutral-600" : "text-neutral-400"}`,
							children: "Supports .zip archives containing GLB, GLTF+BIN, FBX, OBJ+MTL, DAE, PLY, or STL"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlDock, {
					settings,
					backdropCount: stats.backdropCount,
					onUpdate: updateSettings,
					onResetSettings: handleResetSettings,
					animation,
					onSelectClip: (idx) => viewportRef.current?.setActiveClip(idx),
					onTogglePlay: (playing) => viewportRef.current?.setPlaying(playing),
					onSeekAnimation: (t) => viewportRef.current?.seekAnimation(t),
					onSetSpeed: (spd) => viewportRef.current?.setPlaybackSpeed(spd)
				})
			]
		})]
	});
}
// src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
