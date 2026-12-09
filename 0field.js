// @ts-self-types="./0field.d.ts"
//#region dependencies/metatrom-ag/Manu/main/SmartObject.ts
const habitat = globalThis;
const Bare = class {};
const Substrate = habitat.HTMLElement ?? Bare;
/**
* The class above, its model's keys typed as its fields: exported as `SmartObject`, which every SmartObject extends,
* while the class keeps the name the Descriptor's Generator recognises; a class generic over its model extends
* {@link SmartObject.Class}, so its subclasses' keys read as fields without their types. A rule over a key
* is the class's own accessor pair: `get key() { return super.key }` beside a setter that calls `super.key = value`, as
* a setter alone hides the read.
*/
const TypedSmartObject = class SmartObject extends Substrate {
	#model;
	static #below = Object.getPrototypeOf(SmartObject.prototype);
	static #target = Object.create(SmartObject.#below);
	static {
		Object.setPrototypeOf(SmartObject.prototype, new Proxy(SmartObject.#target, {
			get: (below, key, receiver) => SmartObject.#holds(receiver, key) ? SmartObject.#view(() => receiver.#model[key], (value) => receiver[key] = value) : Reflect.get(below, key, receiver),
			set: (below, key, value, receiver) => {
				if (typeof key !== "string" || key in below || !(#model in receiver) || !SmartObject.#isRecord(receiver.#model)) return Reflect.set(below, key, value, receiver);
				if (key.startsWith("@")) throw new TypeError(`${receiver.constructor.name}'s ${key} is written only by its class, through update`);
				SmartObject.#replace(receiver, SmartObject.#checked({
					...receiver.#model,
					[key]: value
				}));
				return true;
			}
		}));
	}
	static #loaded = /* @__PURE__ */ new WeakMap();
	static #described = /* @__PURE__ */ new WeakMap();
	static #refused = /* @__PURE__ */ new WeakMap();
	#observers = /* @__PURE__ */ new Set();
	/**
	* The class itself, without its model's keys as fields: what a class generic over its model extends,
	* `class JsonObject<M> extends SmartObject.Class<M>`, as its fields are known only once its model is. Typed as
	* SmartObject's class, so a typed export extended this way declares its own, as View's does.
	*/
	static get Class() {
		return this;
	}
	/**
	* Makes SmartObject of `element`, a host's element class brought after 0field.js has loaded where the habitat had
	* none: every SmartObject made after is initialized as that element and reaches its members, its model's keys still
	* read as fields, and one naming a member stays in the model alone. A SmartObject made before keeps its fields and
	* reaches the members too, though the element never initialized it. The same element again changes nothing; refused
	* once SmartObject is made of an element — in a tab from the start, or after another — naming it.
	*/
	static useSubstrate(element) {
		const made = Object.getPrototypeOf(SmartObject);
		if (made === element) return;
		if (made !== Bare) throw new Error(`SmartObject is made of ${made.name} already, so it takes no ${element.name} as its substrate`);
		Object.setPrototypeOf(SmartObject, element);
		Object.setPrototypeOf(SmartObject.#target, element.prototype);
		SmartObject.#below = element.prototype;
	}
	/**
	* Whether `value` is a class whose instances are SmartObjects: a function whose prototype is a SmartObject.
	* SmartObject itself is none, as its own prototype is no SmartObject. The predicate narrows to Function to preserve the
	* callers' dynamic instanceof checks.
	*/
	static isClass(value) {
		return typeof value === "function" && value.prototype instanceof SmartObject;
	}
	/** Has `by` observe each change to `object`'s model, for as long as anything else holds `by`; a view calls it as it shows `object`. */
	static observe(object, by) {
		object.#observers.add(new WeakRef(by));
	}
	/** Has `by` observe no more of `object`'s changes; a view calls it as it shows another. */
	static unobserve(object, by) {
		for (const each of object.#observers) if (each.deref() === by) object.#observers.delete(each);
	}
	/**
	* Takes `key` out of `object`'s model, telling its observers, where the model holds it: a removal said as one, as a
	* key written `undefined` is refused. Refused for a JSON-LD keyword, which only the class writes, and where the model
	* is no record.
	*/
	static remove(object, key) {
		if (key.startsWith("@")) throw new TypeError(`${object.constructor.name}'s ${key} is written only by its class, through update`);
		const model = object.#model;
		if (!SmartObject.#isRecord(model)) throw new TypeError(`${object.constructor.name}'s model is no record, so it holds no key ${key}`);
		if (!Object.hasOwn(model, key)) return;
		const { [key]: _removed, ...rest } = model;
		SmartObject.#replace(object, SmartObject.#checked(rest));
	}
	/**
	* Records the namespace and version a class was loaded from, so in a browser it registers as
	* `<namespace>.<class>-<version>`; a class no loader recorded registers as `<class>-0.0.0`.
	* A record the class already holds is taken again as it stands, as both the server of a tab's modules and the tab's
	* restore record a class they reach; refused for a class recorded from another namespace or version, and for one
	* already registered, as its name is then given.
	*/
	static loaded(type, from) {
		const recorded = SmartObject.#loaded.get(type);
		if (recorded !== void 0 && recorded.namespace === from.namespace && recorded.version === from.version) return;
		if (recorded !== void 0) throw new Error(`${type.name} is already recorded as loaded from ${recorded.namespace} ${recorded.version}`);
		const registered = habitat.customElements?.getName(type) ?? null;
		if (registered !== null) throw new Error(`${type.name} is already registered as ${registered}, too late to record where it was loaded from`);
		SmartObject.#loaded.set(type, from);
	}
	/**
	* Keeps the methods `descriptor`, read at `at`, gives `type`, as {@link SmartObject.methodsOf} hands them out: its
	* model's, frozen, so a later change to `descriptor` changes nothing kept. The same methods again — name, `static`,
	* `system` and communication pattern, in the same order — keep the first and where it was read; other methods are
	* refused, naming both places. Before or after {@link SmartObject.loaded}, either way.
	*/
	static described(type, descriptor, at) {
		const { members: methods } = descriptor.model;
		const kept = SmartObject.#described.get(type);
		if (kept === void 0) return void SmartObject.#described.set(type, {
			methods,
			at
		});
		if (!SmartObject.#same(kept.methods, methods)) throw new Error(`${type.name} is described already at ${kept.at}, whose methods differ from ${at}'s`);
	}
	/**
	* Keeps `reason`, why a build refused to bind `type`, a class it carries, to the description it carries for it, so
	* {@link SmartObject.methodsOf} raises it rather than answering as for a class nothing describes; a class described
	* already, before or after, keeps its methods.
	*/
	static refused(type, reason) {
		SmartObject.#refused.set(type, reason);
	}
	/**
	* The methods {@link SmartObject.described} keeps for `type` itself, none of its bases'; undefined where nothing
	* described it. Raises the reason {@link SmartObject.refused} keeps for a class nothing described, so a class whose
	* binding a build refused is told apart from one with no descriptor.
	*/
	static methodsOf(type) {
		const kept = SmartObject.#described.get(type);
		if (kept === void 0 && SmartObject.#refused.has(type)) throw SmartObject.#refused.get(type);
		return kept?.methods;
	}
	/**
	* Takes the model; without one it holds `{}`, where the model's type allows it. In a browser
	* it first registers its class with `customElements`, refusing a name another class holds.
	*/
	constructor(...given) {
		if (habitat.customElements !== void 0) SmartObject.#register(habitat.customElements, new.target);
		super();
		this.#model = SmartObject.#checked(given.length === 0 ? {} : given[0]);
	}
	/** The model, frozen, apart from the object it was given as; a change replaces it through {@link SmartObject.update} or a field, checked as the first. */
	get model() {
		return this.#model;
	}
	/** Replaces the model, checked and frozen like the first. */
	update(model) {
		SmartObject.#replace(this, SmartObject.#checked(model));
	}
	/** Does nothing, until a SmartObject overrides it. */
	start() {}
	/** Does nothing, until a SmartObject overrides it. */
	stop() {}
	/** Does nothing, until a SmartObject overrides it. */
	restored() {}
	/** Does nothing, until a SmartObject overrides it. */
	connected() {}
	/** Does nothing, until a SmartObject overrides it. */
	disconnected() {}
	/** Called by the browser as this element enters a document. */
	connectedCallback() {
		this.connected();
	}
	/** Called by the browser as this element leaves a document. */
	disconnectedCallback() {
		this.disconnected();
	}
	static #register(registry, type) {
		if (registry.getName(type) !== null) return;
		const { namespace, version } = SmartObject.#loaded.get(type) ?? {
			namespace: void 0,
			version: "0.0.0"
		};
		const kebab = type.name.replace(/([a-z0-9])([A-Z])|([A-Z])([A-Z][a-z])/g, "$1$3-$2$4").toLowerCase();
		const name = `${namespace === void 0 ? "" : `${namespace}.`}${kebab}-${version}`;
		const holder = registry.get(name);
		if (holder !== void 0) throw new Error(`${name} is held by the class ${holder.name}, so ${type.name} cannot register under it`);
		registry.define(name, type);
	}
	static #replace(object, model) {
		const before = object.#model;
		object.#model = model;
		const keys = SmartObject.#changed(before, model);
		if (keys.length === 0) return;
		const thrown = [];
		for (const each of object.#observers) {
			const by = each.deref();
			if (by === void 0) object.#observers.delete(each);
			else try {
				by.changed(keys);
			} catch (error) {
				thrown.push(error);
			}
		}
		if (thrown.length > 0) throw new AggregateError(thrown, `${thrown.length} of ${object.constructor.name}'s observers failed on its change to ${keys.join(", ")}; the change stands`);
	}
	static #changed(before, after) {
		if (!SmartObject.#isRecord(before) || !SmartObject.#isRecord(after)) return JSON.stringify(before) === JSON.stringify(after) ? [] : [""];
		return [.../* @__PURE__ */ new Set([...Object.keys(before), ...Object.keys(after)])].filter((key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]));
	}
	static #checked(model) {
		if (!SmartObject.#isSerializable(model)) throw new TypeError("a SmartObject model holds only JSON data");
		return SmartObject.#frozen(JSON.parse(JSON.stringify(model)));
	}
	static #same(kept, given) {
		return kept.length === given.length && kept.every(({ name, static: isStatic, system, communicationPattern }, index) => {
			const other = given[index];
			return name === other.name && isStatic === other.static && system === other.system && communicationPattern === other.communicationPattern;
		});
	}
	static #isRecord(model) {
		return typeof model === "object" && model !== null && !Array.isArray(model);
	}
	static #holds(receiver, key) {
		return typeof key === "string" && !key.startsWith("@") && !(key in SmartObject.#below) && #model in receiver && SmartObject.#isRecord(receiver.#model) && Object.hasOwn(receiver.#model, key);
	}
	static #view(read, write) {
		const value = read();
		if (typeof value !== "object" || value === null) return value;
		const at = (key) => read()[key];
		const view = new Proxy(Array.isArray(value) ? [] : {}, {
			get: (_, key) => {
				const current = read();
				if (typeof key === "string" && Object.hasOwn(current, key)) return SmartObject.#view(() => at(key), (inner) => write(SmartObject.#with(read(), key, inner)));
				if (Array.isArray(current) && typeof key === "string" && SmartObject.#changing.has(key)) return (...given) => {
					const copy = [...current];
					const returned = copy[key](...given);
					write(copy);
					return returned === copy ? view : returned;
				};
				return Reflect.get(current, key);
			},
			set: (_, key, inner) => (write(SmartObject.#with(read(), key, inner)), true),
			deleteProperty: (_, key) => (write(SmartObject.#with(read(), key, void 0)), true),
			has: (_, key) => Reflect.has(read(), key),
			ownKeys: () => Reflect.ownKeys(read()),
			getOwnPropertyDescriptor: (target, key) => {
				const descriptor = Reflect.getOwnPropertyDescriptor(read(), key);
				return descriptor && {
					...descriptor,
					writable: true,
					configurable: !(Array.isArray(target) && key === "length")
				};
			}
		});
		return view;
	}
	static #changing = /* @__PURE__ */ new Set([
		"copyWithin",
		"fill",
		"pop",
		"push",
		"reverse",
		"shift",
		"sort",
		"splice",
		"unshift"
	]);
	static #with(value, key, inner) {
		if (Array.isArray(value)) {
			const copy = [...value];
			Reflect.set(copy, key, inner);
			return copy;
		}
		const { [key]: _, ...rest } = value;
		return inner === void 0 ? rest : {
			...rest,
			[key]: inner
		};
	}
	static #isSerializable(value) {
		if (value === null || typeof value === "boolean" || typeof value === "string") return true;
		if (typeof value === "number") return Number.isFinite(value) && !Object.is(value, -0);
		if (Array.isArray(value)) return value.every(SmartObject.#isSerializable);
		if (typeof value !== "object") return false;
		const prototype = Object.getPrototypeOf(value);
		if (prototype !== Object.prototype && prototype !== null) return false;
		return Object.values(value).every(SmartObject.#isSerializable);
	}
	static #frozen(value) {
		if (typeof value === "object" && value !== null) Object.values(value).forEach(SmartObject.#frozen);
		return Object.freeze(value);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/loading/Program.ts
/**
* Purpose: be one program a realm runs, so whoever started it can await
* its start, find it from its SmartObject, and stop it.
*
* Intention: the kernels make one for each program their realm was started
* with, and `OField` one more for each it runs beside them;
* `OField` hands it out and names it for its SmartObject.
*/
var Program = class extends TypedSmartObject {
	#running;
	#finished = Promise.withResolvers();
	/**
	* Over the file it runs, the words it is given, where its habitat shows what it runs, where it names a place, and the
	* file of the view it shows it in, where it names one.
	*/
	constructor(model) {
		super(model);
		this.#finished.promise.catch(() => {});
	}
	/** The SmartObject it runs, once it has begun; none before. */
	get smartObject() {
		return this.#running?.smartObject;
	}
	/**
	* The words its SmartObject hears: every word given where its file names its model, otherwise those after the
	* model's address; none before it has begun.
	*/
	get heard() {
		return this.#running?.heard ?? [];
	}
	/** Settles once the start of the SmartObject it runs has finished, failing as that start fails. */
	get finished() {
		return this.#finished.promise;
	}
	/** Runs a SmartObject as this program, hearing the words given: starts it, {@link Program.finished} settling with that start. Refused once it runs one. */
	begin(smartObject, heard) {
		if (this.#running !== void 0) throw new Error(`${this.model.address} runs already`);
		this.#running = {
			smartObject,
			heard
		};
		Promise.resolve().then(() => smartObject.start()).then(this.#finished.resolve, this.#finished.reject);
	}
	/** Stops the SmartObject it runs; nothing before it has begun. */
	async stop() {
		await this.#running?.smartObject.stop();
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/Folder.ts
/** Whether an {@link Entry} is a {@link Folder} — by the member only a `Folder` declares. */
function isFolder(entry) {
	return "entries" in entry;
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/GitConfig.ts
/**
* Purpose: make a Git config file's sections and values available as a model.
*
* Intention: {@link GitModules}, {@link GitRepository} and {@link GitRefs}
* use it to read `.gitmodules`, `.git/config` and the common dir's config;
* callers can limit which sections and keys it accepts.
*/
var GitConfig = class GitConfig extends TypedSmartObject {
	/**
	* Reads Git config sections and keys into a model. A missing file gives an empty model. Throws for invalid UTF-8,
	* malformed syntax, or sections and keys rejected by `refuses`.
	*/
	constructor(file, refuses = () => void 0) {
		super(file.exists ? GitConfig.#read(file, refuses) : {});
	}
	/** The object format the config declares: `extensions.objectformat`, `sha1` where it names none. This getter does not validate whether git accepts the repository's format version. */
	get objectFormat() {
		return this.model.extensions?.objectformat ?? "sha1";
	}
	static #read(file, refuses) {
		const bytes = file.read();
		let text;
		try {
			text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
		} catch (error) {
			throw new Error(`not UTF-8: ${file.path}`, { cause: error });
		}
		const sections = /* @__PURE__ */ new Map();
		let named;
		let section;
		const lines = text.split(/\r?\n/);
		for (let index = 0; index < lines.length; index++) {
			const at = index + 1;
			const refuse = (fault) => /* @__PURE__ */ new Error(`${fault}, ${file.path}:${at}: ${lines[index].slice(0, 80)}`);
			const line = lines[index].replace(/^\s+/, "");
			if (line === "" || line.startsWith("#") || line.startsWith(";")) continue;
			if (line.startsWith("[")) {
				const header = /^\[([A-Za-z0-9.-]+)(?:\s+"((?:[^"\\\n]|\\.)*)")?\]\s*(?:[#;].*)?$/.exec(line);
				if (header === null) throw refuse(refuses(void 0) ?? "no section git reads");
				named = {
					name: header[1].toLowerCase(),
					...header[2] === void 0 ? {} : { subsection: header[2].replace(/\\(.)/g, "$1") }
				};
				const fault = refuses(named);
				if (fault !== void 0) throw refuse(fault);
				const key = named.subsection === void 0 ? named.name : `${named.name}.${named.subsection}`;
				section = sections.get(key) ?? /* @__PURE__ */ new Map();
				sections.set(key, section);
				continue;
			}
			const entry = /^([A-Za-z][A-Za-z0-9-]*)\s*(=?)(.*)$/.exec(line);
			if (entry === null) throw refuse(`not a line of ${file.name}`);
			const fault = refuses(named, entry[1]);
			if (fault !== void 0) throw refuse(fault);
			if (section === void 0) throw refuse("a key before any section");
			const key = entry[1].toLowerCase();
			if (entry[2] === "") {
				if (entry[3].trim() !== "" && !/^\s*[#;]/.test(entry[3])) throw refuse(`not a line of ${file.name}`);
				section.set(key, "true");
				continue;
			}
			let raw = entry[3];
			while (/(^|[^\\])(\\\\)*\\$/.test(raw) && index + 1 < lines.length) raw = raw.slice(0, -1) + lines[++index];
			const value = GitConfig.#value(raw);
			if (value === void 0) throw refuse("not a value git reads");
			section.set(key, value);
		}
		return Object.fromEntries([...sections].map(([name, keys]) => [name, Object.fromEntries(keys)]));
	}
	static #value(raw) {
		let value = "";
		let kept = 0;
		let quoted = false;
		const text = raw.replace(/^\s+/, "");
		for (let index = 0; index < text.length; index++) {
			const char = text[index];
			if (char === "\\") {
				const escaped = ESCAPES.get(text[++index]);
				if (escaped === void 0) return void 0;
				value += escaped;
				kept = value.length;
			} else if (char === "\"") {
				quoted = !quoted;
				kept = value.length;
			} else if (!quoted && (char === "#" || char === ";")) break;
			else {
				value += char;
				if (quoted || !/\s/.test(char)) kept = value.length;
			}
		}
		return quoted ? void 0 : value.slice(0, kept);
	}
};
const ESCAPES = /* @__PURE__ */ new Map([
	["\\", "\\"],
	["\"", "\""],
	["n", "\n"],
	["t", "	"],
	["b", "\b"]
]);
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/GitModules.ts
/**
* Purpose: keep what a tree's `.gitmodules` says it takes from other trees.
*
* Intention: git's own file, read as {@link GitConfig}; a `Workbench`
* asks it which dependency sits at which path.
*/
var GitModules = class extends TypedSmartObject {
	/**
	* Reads `.gitmodules` from a file into a model of each submodule's keys, as gitmodules(5) names them; a missing one
	* holds no submodule. A section that is no submodule's, a key a submodule cannot have, and a line git would not read
	* are refused, naming the file and the line; so is a file that is not UTF-8.
	*/
	constructor(file) {
		const sections = new GitConfig(file, submodules).model;
		super(Object.fromEntries(Object.entries(sections).map(([section, keys]) => [section.slice(10), Object.fromEntries(Object.entries(keys).map(([key, value]) => [KEYS.get(key), value]))])));
	}
	/** The path of each submodule that names one. */
	get paths() {
		return Object.values(this.model).flatMap((submodule) => submodule.path === void 0 ? [] : [submodule.path]);
	}
};
const KEYS = new Map([
	"path",
	"url",
	"branch",
	"update",
	"fetchRecurseSubmodules",
	"ignore",
	"shallow"
].map((key) => [key.toLowerCase(), key]));
const submodules = (section, key) => {
	if (key === void 0) return section?.name === "submodule" && section.subsection !== void 0 ? void 0 : "no submodule section";
	if (section === void 0) return "a key before any submodule";
	return KEYS.has(key.toLowerCase()) ? void 0 : `no key a submodule has: ${key}`;
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/Cid.ts
/**
* Purpose: name content by what it holds, so whoever holds the same bytes
* names them alike.
*
* Intention: realizes the CIDv1 of the multiformats specifications in its
* base32 spelling, for two combinations of codec and hash alone: git-raw
* over sha1, the address a `GitObject` is read by, and raw over sha2-256.
*
* @see https://github.com/multiformats/cid
* @see https://github.com/multiformats/multicodec/blob/master/table.csv
*/
var Cid = class Cid extends TypedSmartObject {
	static #combinations = [{
		codec: "git-raw",
		codecCode: 120,
		hash: "sha1",
		hashCode: 17,
		length: 20
	}, {
		codec: "raw",
		codecCode: 85,
		hash: "sha2-256",
		hashCode: 18,
		length: 32
	}];
	static #names = new Map(Cid.#combinations.flatMap((row) => [[row.codecCode, row.codec], [row.hashCode, row.hash]]));
	/**
	* Parses a CID; refused, naming the fault, where it is none, where it is spelled in another base than base32, or
	* where its codec and hash are no combination this class reads.
	*/
	constructor(cid) {
		Cid.#parse(cid);
		super({ cid });
	}
	/**
	* The CIDv1 of a digest already computed, at once: refused where the codec and hash are no combination this class
	* reads, or where the digest's length is not its hash's.
	*/
	static of(codec, hash, digest) {
		const row = Cid.#combinations.find((each) => each.codec === codec && each.hash === hash);
		if (row === void 0) throw new TypeError(`a CID of codec ${codec} over hash ${hash} is not supported`);
		if (digest.length !== row.length) throw new TypeError(`a ${hash} digest is ${row.length} bytes, not ${digest.length}`);
		return new Cid(`b${Cid.#base32(new Uint8Array([
			1,
			row.codecCode,
			row.hashCode,
			row.length,
			...digest
		]))}`);
	}
	/** The CID as it is written, base32 lower with its multibase prefix `b`. */
	get cid() {
		return this.model.cid;
	}
	/** The CID's version, 1: a CIDv0 is spelled in base58btc, which is not read. */
	get version() {
		return 1;
	}
	/** The codec of the content, by its name in the multicodec table. */
	get codec() {
		return Cid.#parse(this.model.cid).codec;
	}
	/** The hash function of its multihash, by its name in the multicodec table. */
	get hash() {
		return Cid.#parse(this.model.cid).hash;
	}
	/** The digest of its multihash, read afresh at each call. */
	get digest() {
		return Cid.#parse(this.model.cid).digest;
	}
	static #parse(cid) {
		if (cid.length === 0) throw new TypeError("an empty string is no CID");
		if (cid.startsWith("Qm")) throw new TypeError(`${cid}: a CIDv0, spelled in base58btc, is not supported; only base32 ('b') is`);
		if (cid[0] !== "b") throw new TypeError(`${cid}: the multibase prefix '${cid[0]}' is not supported; only base32 ('b') is`);
		const bytes = Cid.#unbase32(cid);
		const read = { at: 0 };
		const version = Cid.#varint(bytes, read, cid);
		if (version !== 1) throw new TypeError(`${cid}: CID version ${version} is not supported; only 1 is`);
		const codecCode = Cid.#varint(bytes, read, cid);
		const hashCode = Cid.#varint(bytes, read, cid);
		const length = Cid.#varint(bytes, read, cid);
		const row = Cid.#combinations.find((each) => each.codecCode === codecCode && each.hashCode === hashCode);
		if (row === void 0) throw new TypeError(`${cid}: a CID of codec ${Cid.#name(codecCode)} over hash ${Cid.#name(hashCode)} is not supported`);
		if (length !== row.length) throw new TypeError(`${cid}: its multihash says ${length} bytes, a ${row.hash} digest is ${row.length}`);
		if (bytes.length - read.at !== length) throw new TypeError(`${cid}: its multihash says ${length} bytes, ${bytes.length - read.at} follow`);
		return {
			codec: row.codec,
			hash: row.hash,
			digest: bytes.subarray(read.at)
		};
	}
	static #name(code) {
		return Cid.#names.get(code) ?? `0x${code.toString(16)}`;
	}
	static #varint(bytes, read, cid) {
		let value = 0;
		for (let count = 0; count < 9; count++) {
			const byte = bytes[read.at++];
			if (byte === void 0) throw new TypeError(`${cid}: it ends inside a varint`);
			value += (byte & 127) * 2 ** (7 * count);
			if ((byte & 128) === 0) {
				if (byte === 0 && count > 0) throw new TypeError(`${cid}: a varint is not written minimally`);
				if (!Number.isSafeInteger(value)) throw new TypeError(`${cid}: a varint is larger than this reader takes`);
				return value;
			}
		}
		throw new TypeError(`${cid}: a varint runs longer than nine bytes`);
	}
	static #alphabet = "abcdefghijklmnopqrstuvwxyz234567";
	static #base32(bytes) {
		let text = "";
		let bits = 0;
		let value = 0;
		for (const byte of bytes) {
			value = (value << 8 | byte) & 4095;
			bits += 8;
			while (bits >= 5) {
				text += Cid.#alphabet[value >>> bits - 5 & 31];
				bits -= 5;
			}
		}
		if (bits > 0) text += Cid.#alphabet[value << 5 - bits & 31];
		return text;
	}
	static #unbase32(cid) {
		const bytes = [];
		let bits = 0;
		let value = 0;
		for (const character of cid.slice(1)) {
			const digit = Cid.#alphabet.indexOf(character);
			if (digit < 0) throw new TypeError(`${cid}: '${character}' is no base32 character`);
			value = (value << 5 | digit) & 4095;
			bits += 5;
			if (bits >= 8) {
				bytes.push(value >>> bits - 8 & 255);
				bits -= 8;
			}
		}
		if (bits >= 5 || (value & (1 << bits) - 1) !== 0) throw new TypeError(`${cid}: its base32 spelling does not end on a byte`);
		return new Uint8Array(bytes);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/ContentAddressed.ts
/** The refusal of a block a {@link ContentAddressed} store holds none of. */
var MissingBlock = class extends Error {
	/** The CID asked for, as its location spells it. */
	cid;
	constructor(cid) {
		super(`no block is held for ${cid}`);
		this.name = "MissingBlock";
		this.cid = cid;
	}
};
/** The refusal of a block a {@link ContentAddressed} store holds something other than, its cause the check that failed. */
var DamagedBlock = class extends Error {
	/** The CID asked for, as its location spells it. */
	cid;
	constructor(cid, cause) {
		super(`what is held for ${cid} is not its block`, { cause });
		this.name = "DamagedBlock";
		this.cid = cid;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/bytes.ts
/**
* Purpose: the git readers handle the bytes of an id or a checksum each in
* one way.
*
* Intention: GitObject, GitPack and GitPackIndex use it to compare a digest
* with the one it should be and to name an id or a checksum as git prints
* it.
*/
/** Whether two byte arrays hold the same bytes, in the same order. */
function same$1(a, b) {
	return a.length === b.length && a.every((byte, at) => byte === b[at]);
}
/** The bytes as git prints an id or a checksum: two lowercase hex digits a byte. */
function hex(bytes) {
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitObject.ts
/**
* Purpose: a git object is read from a block only where the block's SHA-1
* is its address's digest and the block is framed as git frames an object.
*
* Intention: reads git's object format, as gitformat-loose describes it,
* from the bytes a block holds under a {@link Cid} of codec `git-raw` over
* `sha1`, the address the git object id is; it uses the habitat's
* `crypto.subtle`, which hashes the same in Node, Deno, Bun and a browser,
* and compares the digest through `../bytes.ts`.
*
* @see https://git-scm.com/docs/gitformat-loose
*/
var GitObject = class GitObject extends TypedSmartObject {
	#block;
	#payloadStart;
	constructor(type, address, block, payloadStart) {
		super({
			type,
			cid: address.cid
		});
		this.#block = block;
		this.#payloadStart = payloadStart;
	}
	/**
	* The object a block's bytes hold — `<type> <length>\0<payload>`, uncompressed — once their SHA-1 is the digest of
	* the address they were asked for by. Refused, naming the fault, where the address is no git object's, where the
	* bytes do not match it, and where they hold no git object: a type outside blob, tree, commit and tag, a length
	* written otherwise than git writes it, or one the payload does not have.
	*/
	static async read(bytes, address) {
		if (address.codec !== "git-raw") throw new TypeError(`${address.cid} is no git object's address, its codec is ${address.codec}`);
		const held = new Uint8Array(bytes);
		if (!same$1(new Uint8Array(await crypto.subtle.digest("SHA-1", held)), address.digest)) throw new TypeError(`the bytes given for ${address.cid} do not match it`);
		const { type, payloadStart } = GitObject.#frame(held, address.cid);
		return new GitObject(type, address, held, payloadStart);
	}
	/** The object's type, as its header names it. */
	get type() {
		return this.model.type;
	}
	/** The address the object was read by and matches. */
	get address() {
		return new Cid(this.model.cid);
	}
	/** The bytes after the header — a blob's content, a tree's entries, a commit's or a tag's text — a copy of their own. */
	get payload() {
		return this.#block.slice(this.#payloadStart);
	}
	/** The block the object was read from — `<type> <length>\0<payload>`, as git frames it — a copy of its own. */
	get block() {
		return this.#block.slice();
	}
	/** The types a git object has, as its header names them. */
	static types = [
		"blob",
		"tree",
		"commit",
		"tag"
	];
	static #frame(bytes, cid) {
		const end = bytes.indexOf(0);
		if (end < 0) throw new TypeError(`${cid}: its header ends nowhere, the bytes hold no NUL`);
		const header = new TextDecoder("utf-8", { ignoreBOM: true }).decode(bytes.subarray(0, end));
		const match = /^([a-z]+) (0|[1-9][0-9]*)$/.exec(header);
		if (match === null) throw new TypeError(`${cid}: '${header}' is no git object header`);
		const [, type, length] = match;
		if (!GitObject.types.includes(type)) throw new TypeError(`${cid}: '${type}' is no git object type`);
		const payloadLength = bytes.length - end - 1;
		if (length !== String(payloadLength)) throw new TypeError(`${cid}: its header says ${length} bytes, ${payloadLength} follow`);
		return {
			type,
			payloadStart: end + 1
		};
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/Zlib.ts
/**
* Purpose: git's zlib streams are read and written the same way wherever
* git's objects are.
*
* Intention: inflates with the habitat's `DecompressionStream` and deflates
* with its `CompressionStream`; its readers — `GitBlocks` for loose
* objects, `GitPack` for packed ones — set the bound and name each fault
* in their own terms.
*
* @see https://www.rfc-editor.org/rfc/rfc1950
*/
var Zlib = class Zlib extends TypedSmartObject {
	/**
	* The bytes a zlib stream inflates to, its input fed in slices of 4 KiB as the output is read. After each piece of
	* output, `watch` sees every piece so far and their length, and stops the stream by throwing where a bound is passed:
	* the stream is cancelled and what it threw rises. Where the stream itself
	* fails — no zlib stream, bytes after its end, a cut — `broken` names the fault from the host's message. The host's
	* failure to inflate at all, such as a habitat without `DecompressionStream`, rises as it raised it.
	*/
	static async inflate(stream, watch, broken) {
		let fed = 0;
		const reader = new ReadableStream({ pull(controller) {
			if (fed >= stream.length) return controller.close();
			controller.enqueue(stream.slice(fed, fed + 4096));
			fed += 4096;
		} }, { highWaterMark: 0 }).pipeThrough(new DecompressionStream("deflate")).getReader();
		const pieces = [];
		let length = 0;
		for (;;) {
			let read;
			try {
				read = await reader.read();
			} catch (error) {
				throw broken(error.message);
			}
			if (read.done) break;
			pieces.push(read.value);
			length += read.value.length;
			try {
				watch(pieces, length);
			} catch (error) {
				await reader.cancel();
				throw error;
			}
		}
		const bytes = new Uint8Array(length);
		let at = 0;
		for (const piece of pieces) {
			bytes.set(piece, at);
			at += piece.length;
		}
		return bytes;
	}
	/** The zlib stream of bytes, as git reads a loose object. The host's failure to deflate at all rises as it raised it. */
	static async deflate(bytes) {
		return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
	}
	/**
	* Whether a zlib stream ends in the Adler-32 of what it inflated to. Checked here in every habitat, as Deno's
	* `DecompressionStream` hands out a stream cut in its Adler-32 as whole.
	*/
	static endsInAdler32(stream, inflated) {
		return stream.length >= 6 && new DataView(stream.buffer, stream.byteOffset + stream.length - 4).getUint32(0) === Zlib.#adler32(inflated);
	}
	static #adler32(bytes) {
		let a = 1;
		let b = 0;
		for (const byte of bytes) {
			a = (a + byte) % 65521;
			b = (b + a) % 65521;
		}
		return (b << 16 | a) >>> 0;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/blocks/GitBlocks.ts
/**
* Purpose: the objects a git repository holds loose are read as the
* blocks their ids address, each checked before it is handed out.
*
* Intention: realizes {@link ContentAddressed} over the `objects` folder
* of a git dir, its loose objects as gitformat-loose lays them out,
* inflated through {@link Zlib}; reads each block
* through {@link GitObject}, so only one that matches its {@link Cid}
* leaves.
*
* @see https://git-scm.com/docs/gitformat-loose
*/
var GitBlocks = class GitBlocks extends TypedSmartObject {
	#objects;
	/** Over the `objects` folder of a git dir. */
	constructor(objects) {
		super({ path: objects.path });
		this.#objects = objects;
	}
	location(address) {
		const at = address.indexOf("#");
		return new Cid(at === -1 ? address : address.slice(0, at)).cid;
	}
	/** A CID of another codec than `git-raw` is refused as missing: a git repository holds no such block. */
	async get(location) {
		const address = new Cid(this.location(location));
		if (address.codec !== "git-raw") throw new MissingBlock(address.cid);
		const loose = this.#loose(address);
		if (!loose.exists) throw new MissingBlock(address.cid);
		const stored = loose.read();
		const block = await GitBlocks.#inflate(stored, address.cid);
		if (typeof globalThis.crypto?.subtle?.digest !== "function") throw new Error(`${address.cid}: this habitat holds no crypto.subtle.digest to check its block by`);
		try {
			return (await GitObject.read(block, address)).block;
		} catch (error) {
			if (error instanceof TypeError) throw new DamagedBlock(address.cid, error);
			throw error;
		}
	}
	getSync(location) {
		throw new Error(`${location}: a git repository's blocks are read only by waiting`);
	}
	async has(location) {
		const address = new Cid(this.location(location));
		return address.codec === "git-raw" && this.#loose(address).exists;
	}
	hasSync(location) {
		throw new Error(`${location}: a git repository's blocks are read only by waiting`);
	}
	list(address) {
		return Promise.reject(/* @__PURE__ */ new Error(`${address}: a git repository's blocks are not listed`));
	}
	listSync(address) {
		throw new Error(`${address}: a git repository's blocks are not listed`);
	}
	realizes(_location) {
		return false;
	}
	realized(location) {
		throw new Error(`${location}: a git repository's blocks realize no SmartObject`);
	}
	#loose(address) {
		const id = Array.from(address.digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
		return this.#objects.file(`${id.slice(0, 2)}/${id.slice(2)}`);
	}
	static async #inflate(stored, cid) {
		const damaged = (fault) => new DamagedBlock(cid, new TypeError(fault));
		let framed;
		const block = await Zlib.inflate(stored, (pieces, length) => {
			try {
				framed ??= GitBlocks.#framed(pieces);
			} catch (error) {
				throw damaged(error.message);
			}
			if (framed === void 0 && length >= 32) throw damaged(`has no header within git's 32 bytes`);
			if (framed !== void 0 && length > framed) throw damaged(`inflates past the ${framed} bytes its header frames`);
		}, (message) => damaged(`holds no zlib stream that ends where the file does: ${message}`));
		if (framed === void 0 || block.length < framed) throw damaged(`its zlib stream ends before what its header frames`);
		if (!Zlib.endsInAdler32(stored, block)) throw damaged("its zlib stream does not end in the Adler-32 of what it holds");
		return block;
	}
	static #framed(chunks) {
		const head = /* @__PURE__ */ new Uint8Array(32);
		let filled = 0;
		for (const chunk of chunks) {
			const part = chunk.subarray(0, 32 - filled);
			head.set(part, filled);
			filled += part.length;
			if (filled === 32) break;
		}
		const end = head.subarray(0, filled).indexOf(0);
		if (end < 0) return void 0;
		const match = /^[a-z]+ (0|[1-9][0-9]*)$/.exec(new TextDecoder("utf-8", { ignoreBOM: true }).decode(head.subarray(0, end)));
		if (match === null) throw new TypeError("has no git object header");
		const framed = end + 1 + Number(match[1]);
		if (!Number.isSafeInteger(framed)) throw new TypeError(`frames ${end + 1} bytes of header and ${match[1]} of payload, beyond what this reader holds exactly`);
		return framed;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitHeaders.ts
/**
* Purpose: a commit's or an annotated tag's raw names, header values and
* message are read as git wrote them, byte for byte, an object id as the
* object it names, and refused where git's own check refuses how they are
* written, or where their bytes have no place in these fields.
*
* Intention: the base `GitCommit` and `GitTag` extend; hands out the
* addresses it reads as a {@link Cid}.
*
* @see https://git-scm.com/docs/gitformat-signature
*/
var GitHeaders = class GitHeaders extends TypedSmartObject {
	#headers;
	#message;
	constructor(address, headers, message) {
		super({ cid: address.cid });
		this.#headers = headers;
		this.#message = message;
	}
	/** The address the object was read by. */
	get address() {
		return new Cid(this.model.cid);
	}
	/**
	* The header lines after the ones the class reads, in their order — `encoding`, `gpgsig`, `mergetag` and any git
	* does not know — each value with its continuation lines joined by a newline, the space that led each dropped. A
	* commit's signature is its `gpgsig` header, as written.
	*/
	get headers() {
		return Object.freeze(this.#headers.map((header) => Object.freeze({
			name: header.name,
			value: header.value.slice()
		})));
	}
	/**
	* The bytes after the empty line that ends the headers; none where the object holds no empty line. A tag's signature
	* is the end of its message, as written.
	*/
	get message() {
		return this.#message?.slice();
	}
	/**
	* The header lines up to the empty line, and the message after it. A line led by a space continues the one before.
	* Refused where a header holds a NUL or ends without a newline and where a continuation line continues nothing, as
	* git refuses them; refused besides, as a limit of these fields and no fault git finds, where a line holds no
	* space, as its name and its value would be one.
	*/
	static lines(payload, cid) {
		const headers = [];
		let at = 0;
		while (at < payload.length && payload[at] !== 10) {
			const end = payload.indexOf(10, at);
			const line = payload.subarray(at, end < 0 ? payload.length : end);
			if (line.includes(0)) throw new TypeError(`${cid}: the header at byte ${at} holds a NUL`);
			if (end < 0) throw new TypeError(`${cid}: the header at byte ${at} ends without a newline`);
			if (line[0] === 32) {
				const last = headers.at(-1);
				if (last === void 0) throw new TypeError(`${cid}: the continuation line at byte ${at} continues nothing`);
				last.value = GitHeaders.#joined(last.value, line.subarray(1));
			} else {
				const space = line.indexOf(32);
				if (space < 0) throw new TypeError(`${cid}: the header at byte ${at} holds no space between its name and its value`);
				headers.push({
					name: GitHeaders.characters(line.subarray(0, space)),
					value: line.slice(space + 1)
				});
			}
			at = end + 1;
		}
		return {
			headers,
			message: at < payload.length ? payload.slice(at + 1) : void 0
		};
	}
	/**
	* The value of a header the class reads, which holds one line. Refused where the header is continued, as a limit of
	* these fields and no fault git finds in every case: its further lines have no field.
	*/
	static line(header, cid) {
		if (header.value.includes(10)) throw new TypeError(`${cid}: its ${header.name} line is continued`);
		return header.value;
	}
	/**
	* The address a header names by a git object id, its forty hex digits in either case. Refused where the value is
	* none.
	*/
	static objectId(value, what, cid) {
		const hex = GitHeaders.characters(value);
		if (!/^[0-9a-fA-F]{40}$/.test(hex)) throw new TypeError(`${cid}: its ${what} '${hex}' is no git object id`);
		return Cid.of("git-raw", "sha1", Uint8Array.from(hex.match(/../g), (pair) => parseInt(pair, 16)));
	}
	/**
	* A person and a moment, as git writes them: `name <email> seconds ±hhmm`. Refused, naming the fault, where `git
	* fsck --strict` refuses it; refused besides, as a limit of these fields and no fault git finds, where the seconds
	* are led by anything but the one space git writes, a tab among it, as those bytes have no field.
	*/
	static identity(value, what, cid) {
		const fault = (text) => /* @__PURE__ */ new TypeError(`${cid}: its ${what} ${text}`);
		if (value[0] === 60) throw fault("has no name before its email");
		const open = value.findIndex((byte) => byte === 60 || byte === 62);
		if (open < 0) throw fault("has no email");
		if (value[open] === 62) throw fault(`has a '>' in its name`);
		if (value[open - 1] !== 32) throw fault("has no space before its email");
		const close = value.findIndex((byte, at) => at > open && (byte === 60 || byte === 62));
		if (close < 0 || value[close] === 60) throw fault("has an email that does not end");
		if (value[close + 1] !== 32) throw fault("has no space before its date");
		const date = GitHeaders.characters(value.subarray(close + 2));
		const match = /^(0|[1-9][0-9]*) ([+-][0-9]{4})$/.exec(date);
		if (match === null) throw fault(`has '${date}', no date and time zone as git writes them`);
		const seconds = BigInt(match[1]);
		if (seconds > 9223372036854775807n) throw fault(`has ${seconds} seconds, beyond a signed 64-bit time`);
		return {
			name: value.slice(0, open - 1),
			email: value.slice(open + 1, close),
			seconds,
			offset: match[2]
		};
	}
	/** A copy of an identity, its bytes apart from the ones held. */
	static copied(identity) {
		return Object.freeze({
			...identity,
			name: identity.name.slice(),
			email: identity.email.slice()
		});
	}
	/** Bytes as text, one character a byte, so none is lost or replaced. */
	static characters(bytes) {
		let text = "";
		for (const byte of bytes) text += String.fromCharCode(byte);
		return text;
	}
	static #joined(value, more) {
		const joined = new Uint8Array(value.length + 1 + more.length);
		joined.set(value);
		joined[value.length] = 10;
		joined.set(more, value.length + 1);
		return joined;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitTag.ts
/**
* Purpose: an annotated tag is read as git wrote it, and refused where
* git's own check refuses its structure.
*
* Intention: extends {@link GitHeaders}; uses {@link GitObject}.
*/
var GitTag = class GitTag extends GitHeaders {
	#object;
	#type;
	#name;
	#tagger;
	constructor(object, fields) {
		super(object.address, fields.headers, fields.message);
		this.#object = fields.object.cid;
		this.#type = fields.type;
		this.#name = fields.name;
		this.#tagger = fields.tagger;
	}
	/**
	* The tag a git object holds: `object`, `type` and `tag`, in this order, an optional `tagger`, then any further
	* header, an empty line and the message. Refused, naming the fault, where the object is no tag, where git does not
	* read it, and where `git fsck --strict` reports an error of its own: a tagger git does not write, a NUL in a header,
	* a header without its newline, a continued tagger name. Refused besides, as a limit of these fields and no fault
	* git finds: a continuation line of the tag's name, whose first line alone git reads, or of its tagger after the
	* time zone, the seconds led by more than one space, a header line without a space. A tag without a tagger, with an
	* empty name or one no ref may take, is read, as git reads it.
	*/
	static of(object) {
		const cid = object.address.cid;
		if (object.type !== "tag") throw new TypeError(`${cid} is a ${object.type}, no tag`);
		const { headers, message } = GitHeaders.lines(object.payload, cid);
		const [named, typed, tagged] = headers;
		if (named?.name !== "object") throw new TypeError(`${cid}: its first header is no object`);
		if (typed?.name !== "type") throw new TypeError(`${cid}: its second header is no type`);
		const type = GitHeaders.characters(GitHeaders.line(typed, cid));
		if (!GitObject.types.includes(type)) throw new TypeError(`${cid}: '${type}' is no git object type`);
		if (tagged?.name !== "tag") throw new TypeError(`${cid}: its third header is no tag name`);
		const tagger = headers[3]?.name === "tagger" ? GitHeaders.identity(GitHeaders.line(headers[3], cid), "tagger", cid) : void 0;
		return new GitTag(object, {
			object: GitHeaders.objectId(GitHeaders.line(named, cid), "object", cid),
			type,
			name: GitHeaders.line(tagged, cid),
			tagger,
			headers: headers.slice(tagger === void 0 ? 3 : 4),
			message
		});
	}
	/** The object the tag names; a tag it names is named by its address, as any object. */
	get object() {
		return new Cid(this.#object);
	}
	/** The type the tag says its object is. */
	get type() {
		return this.#type;
	}
	/** The tag's name, as its `tag` header holds it. */
	get name() {
		return this.#name.slice();
	}
	/** Who tagged it, and when; none in a tag git wrote before it wrote a tagger. */
	get tagger() {
		return this.#tagger && GitHeaders.copied(this.#tagger);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/refs/GitRefs.ts
/**
* Purpose: read the refs a working tree sees as git reads them, and refuse,
* naming the fault, what git or this reader cannot read.
*
* Intention: reads git's files ref store, as gitrepository-layout
* describes it — loose refs, `packed-refs` and symbolic refs — over the
* {@link Folder}s of a working tree's git dir and its common dir, which
* {@link GitRepository} finds; reads the common dir's config through
* {@link GitConfig}; hands each object out as the {@link Cid} its git object
* id is.
*
* @see https://git-scm.com/docs/gitrepository-layout
*/
var GitRefs = class GitRefs extends TypedSmartObject {
	#gitDir;
	#commonDir;
	/**
	* The refs a working tree sees: its HEAD and its own refs — under `refs/worktree/`, `refs/bisect/` and
	* `refs/rewritten/` — in its git dir, every other ref in the common dir. Refused, as limits of this reader, where the
	* common dir's config names a ref storage other than files, reftable among them, or the object format SHA-256.
	*/
	constructor(gitDir, commonDir) {
		super({ path: gitDir.path });
		const config = new GitConfig(commonDir.file("config"));
		const extensions = config.model.extensions ?? {};
		if (extensions.refstorage !== void 0 && extensions.refstorage !== "files") throw new TypeError(`${commonDir.path} keeps its refs as ${extensions.refstorage}, which this reader does not read`);
		if (config.objectFormat !== "sha1") throw new TypeError(`${commonDir.path} is a ${config.objectFormat} repository, whose ids no git-raw address over sha1 names`);
		this.#gitDir = gitDir;
		this.#commonDir = commonDir;
	}
	/**
	* The object a ref names — `HEAD` or a full name under `refs/` — following symbolic refs, at most four in a row, the
	* first counted, as git follows them; `undefined` where no ref has the name or a symbolic ref names a branch not yet
	* born. Refused, naming the fault, where the name is none git allows, where a loose ref holds neither an id nor a
	* symbolic ref git reads — the packed ref of the same name left aside in both cases — where a chain runs longer or
	* leads back to itself, and where `packed-refs`, read once no loose ref holds the name, holds a line git does not
	* read. As rules of this reader where git's own commands answer apart: a loose ref is read beside a `packed-refs` git
	* does not read; the null id is refused, and so is a `packed-refs` naming a ref twice or out of the order its header
	* promises; a ref file in another encoding than UTF-8 is refused as a limit. A loose ref git keeps as a symbolic link
	* reads as no ref, as a Folder holds no link.
	*/
	resolve(name) {
		GitRefs.#refuseUnnamed(name);
		const seen = /* @__PURE__ */ new Set([name]);
		let current = name;
		for (let symbolic = 0;;) {
			const held = this.#held(current);
			if (held === void 0 || held instanceof Cid) return held;
			symbolic++;
			if (seen.has(held.target)) throw new TypeError(`the ref ${name} leads back to ${held.target} on its own way`);
			if (symbolic > 4) throw new TypeError(`the ref ${name} runs through more than the four symbolic refs git follows`);
			seen.add(held.target);
			current = held.target;
		}
	}
	/** The ref a symbolic ref names, as it holds it, even a branch not yet born; `undefined` where the name holds an id or no ref. Refused as {@link resolve} refuses a name or a loose ref. */
	target(name) {
		GitRefs.#refuseUnnamed(name);
		const loose = this.#loose(name);
		return loose !== void 0 && !(loose instanceof Cid) && loose !== "folder" ? loose.target : void 0;
	}
	/**
	* Every ref this working tree sees under `refs/`, by its full name in git's order, as the object it names: a loose
	* ref over a packed one, a symbolic ref as what it resolves to, left out where it names a branch not yet born, and a
	* file named as git names no ref — starting with `.` or ending with `.lock` — passed over, as git lists them; a loose
	* ref kept as a symbolic link left out, as a Folder holds no link. Refused, as a rule of this reader where git
	* for-each-ref passes over it with a warning, where any ref it holds is refused or a loose ref's name is one git does
	* not allow.
	*/
	get all() {
		const names = /* @__PURE__ */ new Set();
		for (const name of GitRefs.#files(this.#commonDir.folder("refs"), "refs")) names.add(name);
		for (const own of GitRefs.#owned) for (const name of GitRefs.#files(this.#gitDir.folder(own), own)) names.add(name);
		for (const name of this.#packed().keys()) if (!GitRefs.#own(name)) names.add(name);
		const all = /* @__PURE__ */ new Map();
		for (const name of [...names].sort(GitRefs.#order)) {
			const cid = this.resolve(name);
			if (cid !== void 0) all.set(name, cid);
		}
		return all;
	}
	static #owned = [
		"refs/worktree",
		"refs/bisect",
		"refs/rewritten"
	];
	static #own(name) {
		return name === "HEAD" || GitRefs.#owned.some((own) => name.startsWith(`${own}/`));
	}
	#held(name) {
		const loose = this.#loose(name);
		if (loose === "folder") return void 0;
		if (loose !== void 0 || GitRefs.#own(name)) return loose;
		return this.#packed().get(name);
	}
	#loose(name) {
		const folder = GitRefs.#own(name) ? this.#gitDir : this.#commonDir;
		if (folder.folder(name).exists) return "folder";
		const file = folder.file(name);
		if (!file.exists) return void 0;
		const text = GitRefs.#text(file).replace(/[ \t\n\r]+$/, "");
		if (text.startsWith("ref:")) {
			const target = text.slice(4).replace(/^[ \t\n\r]+/, "");
			if (!(target.startsWith("refs/") ? GitRefs.#allows(target) : target === "HEAD" && name !== "HEAD")) throw new TypeError(`the ref ${name} names ${JSON.stringify(target)}, which is no ref git allows there`);
			return { target };
		}
		const id = /^[0-9a-fA-F]{40}(?=$|[ \t\n\r])/.exec(text)?.[0];
		if (id === void 0) throw new TypeError(`the ref ${name} holds neither an id nor a symbolic ref git reads`);
		return GitRefs.#cid(id, `the ref ${name}`);
	}
	#packed() {
		const packed = /* @__PURE__ */ new Map();
		const file = this.#commonDir.file("packed-refs");
		if (!file.exists) return packed;
		const text = GitRefs.#text(file);
		if (text === "") return packed;
		if (!text.endsWith("\n")) throw new TypeError("packed-refs ends within a line");
		const lines = text.slice(0, -1).split("\n");
		const header = lines[0].startsWith("# pack-refs with:") ? lines[0].slice(17).split(" ").filter(Boolean) : void 0;
		let previous;
		let last;
		lines.forEach((line, at) => {
			if (at === 0 && header !== void 0) return;
			const where = `packed-refs line ${at + 1}`;
			const peeled = /^\^([0-9a-fA-F]{40})$/.exec(line);
			if (peeled !== null) {
				if (previous !== "ref") throw new TypeError(`${where} peels no ref before it`);
				GitRefs.#cid(peeled[1], where);
				previous = "peeled";
				return;
			}
			const ref = /^([0-9a-fA-F]{40}) ([^]*)$/.exec(line);
			if (ref === null) throw new TypeError(`${where} is no line git reads: ${JSON.stringify(line.slice(0, 80))}`);
			const [, id, name] = ref;
			if (!name.startsWith("refs/") || !GitRefs.#allows(name)) throw new TypeError(`${where} names ${JSON.stringify(name)}, which is no ref git allows`);
			if (packed.has(name)) throw new TypeError(`${where} names ${name} again`);
			if (header?.includes("sorted") && last !== void 0 && GitRefs.#order(last, name) > 0) throw new TypeError(`${where} names ${name} after ${last}, out of the order its header promises`);
			packed.set(name, GitRefs.#cid(id, where));
			last = name;
			previous = "ref";
		});
		return packed;
	}
	static *#files(folder, prefix) {
		for (const entry of folder.entries) {
			if (entry.name.startsWith(".") || entry.name.endsWith(".lock")) continue;
			const name = `${prefix}/${entry.name}`;
			if (GitRefs.#owned.includes(name)) continue;
			if (isFolder(entry)) {
				yield* GitRefs.#files(entry, name);
				continue;
			}
			if (!GitRefs.#allows(name)) throw new TypeError(`a loose ref is named ${JSON.stringify(name)}, which is no ref git allows`);
			yield name;
		}
	}
	static #refuseUnnamed(name) {
		if (name !== "HEAD" && !(name.startsWith("refs/") && GitRefs.#allows(name))) throw new TypeError(`${JSON.stringify(name)} is neither HEAD nor a full name under refs/ git allows`);
	}
	static #allows(name) {
		const parts = name.split("/");
		return name !== "@" && !name.endsWith(".") && !name.includes("..") && !name.includes("@{") && !/[\x00-\x20\x7f~^:?*[\\]/.test(name) && parts.every((part) => part !== "" && !part.startsWith(".") && !part.endsWith(".lock"));
	}
	static #text(file) {
		try {
			return new TextDecoder("utf-8", {
				fatal: true,
				ignoreBOM: true
			}).decode(file.read());
		} catch (error) {
			throw new TypeError(`${file.path} is not UTF-8, the one encoding this reader reads`, { cause: error });
		}
	}
	static #cid(id, where) {
		if (/^0{40}$/.test(id)) throw new TypeError(`${where} names the null id, which names no object`);
		return Cid.of("git-raw", "sha1", Uint8Array.from(id.match(/../g), (pair) => parseInt(pair, 16)));
	}
	static #order(a, b) {
		const [left, right] = [new TextEncoder().encode(a), new TextEncoder().encode(b)];
		for (let at = 0; at < Math.min(left.length, right.length); at++) if (left[at] !== right[at]) return left[at] - right[at];
		return left.length - right.length;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/GitRepository.ts
/**
* Purpose: read what git keeps for one working tree.
*
* Intention: reads git's own layout, as its documentation describes it,
* the common dir's config as {@link GitConfig}, the refs as
* {@link GitRefs} and the objects as {@link GitBlocks}, following a tag
* as {@link GitObject} and {@link GitTag} read it. It uses the
* {@link Folder} it sits in, which a subclass kept apart from any tree may lack.
*/
var GitRepository = class extends TypedSmartObject.Class {
	#folder;
	/**
	* The working tree at a folder; its model holds the folder's path, unless a subclass's holds more. Without a folder
	* — a subclass's model stored apart from any tree — it is given its model.
	*/
	constructor(folder, model = { path: folder.path }) {
		super(model);
		this.#folder = folder;
	}
	/** The folder of the working tree; refused where this one has none on this host. */
	get folder() {
		if (this.#folder === void 0) throw new Error("no working tree on this host");
		return this.#folder;
	}
	/** The path of the working tree's folder. */
	get path() {
		return this.folder.path;
	}
	/**
	* The branch checked out here, even one not yet born, or the sha HEAD names where it names no branch — detached, or a
	* symbolic ref outside `refs/heads/` — none without a HEAD, or where that ref is not yet born. Refused, as
	* {@link GitRefs} refuses it, where HEAD holds nothing git reads, and, as {@link refs} is, at the limits of this
	* reader, which git reads past.
	*/
	get head() {
		const refs = this.refs;
		if (refs === void 0 || !this.gitDir.file("HEAD").exists) return void 0;
		const target = refs.target("HEAD");
		if (target?.startsWith("refs/heads/")) return target.slice(11);
		const digest = refs.resolve("HEAD")?.digest;
		return digest === void 0 ? void 0 : Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
	}
	/**
	* The refs this working tree sees, as {@link GitRefs} reads them; none without a git dir. Refused at the limits of
	* this reader, which say nothing of the repository's validity: a reftable or SHA-256 repository, and a common dir's
	* config {@link GitConfig} does not read.
	*/
	get refs() {
		const gitDir = this.gitDir;
		const commonDir = this.commonDir;
		return gitDir === void 0 || commonDir === void 0 ? void 0 : new GitRefs(gitDir, commonDir);
	}
	/** The common dir's loose objects, as a store of the blocks they address, each checked before it is handed out; none without a git dir. */
	get blocks() {
		const commonDir = this.commonDir;
		return commonDir === void 0 ? void 0 : new GitBlocks(commonDir.folder("objects"));
	}
	/**
	* The commit a ref names by its full name, as {@link GitRefs} resolves it: a commit as it is, an annotated tag
	* followed, tag by tag, to the commit it ends at; none where no ref holds the name, or without a git dir. Refused as
	* {@link GitRefs} refuses a name, a short one among them, and as {@link blocks} refuses a block on the way — a
	* block missing there among them; refused with a TypeError, naming the ref and the object, where the chain ends at
	* a tree or a blob.
	*/
	async peel(ref) {
		const store = this.blocks;
		let address = this.refs?.resolve(ref);
		if (address === void 0 || store === void 0) return void 0;
		for (;;) {
			const object = await GitObject.read(await store.get(store.location(address.cid)), address);
			if (object.type === "commit") return address;
			if (object.type !== "tag") throw new TypeError(`${ref} peels to the ${object.type} ${address.cid}, no commit`);
			address = GitTag.of(object).object;
		}
	}
	/** The git dir a `.git` file names, as git wrote it; none where `.git` is a folder or missing. */
	get pointer() {
		const pointer = this.folder.file(".git");
		return pointer.exists ? /^gitdir:\s*(.+)$/m.exec(pointer.readText())?.[1].trim() : void 0;
	}
	/** The URL of a remote, as the common dir's config names it; none where it names none. */
	remote(name) {
		const git = this.commonDir;
		return git === void 0 ? void 0 : new GitConfig(git.file("config")).model[`remote.${name}`]?.url;
	}
	/**
	* The worktrees the common dir keeps a record of — `<common dir>/worktrees/<name>/gitdir` — each by its record's name
	* and the path git wrote for it, its `/.git` dropped.
	*/
	get worktrees() {
		const records = this.commonDir?.folder("worktrees");
		if (records === void 0) return [];
		return records.entries.flatMap((record) => isFolder(record) && record.file("gitdir").exists ? [{
			name: record.name,
			path: record.file("gitdir").readText().trim().replace(/\/\.git$/, "")
		}] : []);
	}
	/** The common dir, which a worktree's git dir names in `commondir`, and is the git dir itself elsewhere; none without one. */
	get commonDir() {
		const gitDir = this.gitDir;
		if (gitDir === void 0) return void 0;
		const common = gitDir.file("commondir");
		return common.exists ? this.#at(common.readText().trim(), gitDir) : gitDir;
	}
	/** The git dir: `.git` itself where it is a folder, the one a `.git` file names, none where there is neither. */
	get gitDir() {
		if (this.folder.folder(".git").exists) return this.folder.folder(".git");
		const named = this.pointer;
		return named === void 0 ? void 0 : this.#at(named, this.folder);
	}
	#at(path, from) {
		const absolute = path.startsWith("/") || /^[A-Za-z]:\//.test(path) ? path : `${from.path}/${path}`;
		const names = [];
		for (const name of absolute.split("/")) {
			if (name === "" || name === ".") continue;
			if (name === "..") names.pop();
			else names.push(name);
		}
		return this.folder.at(/^[A-Za-z]:$/.test(names[0] ?? "") ? names.join("/") : `/${names.join("/")}`);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitCommit.ts
/**
* Purpose: a commit is read as git wrote it, and refused where git's own
* check refuses its structure.
*
* Intention: extends {@link GitHeaders}; uses {@link GitObject}.
*/
var GitCommit = class GitCommit extends GitHeaders {
	#tree;
	#parents;
	#author;
	#committer;
	constructor(object, fields) {
		super(object.address, fields.headers, fields.message);
		this.#tree = fields.tree.cid;
		this.#parents = fields.parents.map((parent) => parent.cid);
		this.#author = fields.author;
		this.#committer = fields.committer;
	}
	/**
	* The commit a git object holds: `tree`, any `parent`, one `author` and `committer`, in this order, then any further
	* header, an empty line and the message. Refused, naming the fault, where the object is no commit, where git does
	* not read it, and where `git fsck --strict` reports an error of its own: a missing or second author, a missing
	* committer, an identity git does not write, a NUL in a header or the message, a header without its newline.
	* Refused besides, as a limit of these fields and no fault git finds: a continuation line of the committer, the
	* seconds led by more than one space, a header line without a space.
	*/
	static of(object) {
		const cid = object.address.cid;
		if (object.type !== "commit") throw new TypeError(`${cid} is a ${object.type}, no commit`);
		const payload = object.payload;
		const { headers, message } = GitHeaders.lines(payload, cid);
		if (message?.includes(0)) throw new TypeError(`${cid}: its message holds a NUL`);
		let at = 0;
		const next = (name) => {
			const header = headers[at];
			if (header?.name !== name) return void 0;
			at++;
			return GitHeaders.line(header, cid);
		};
		const tree = next("tree");
		if (tree === void 0) throw new TypeError(`${cid}: its first header is no tree`);
		const parents = [];
		for (let parent = next("parent"); parent !== void 0; parent = next("parent")) parents.push(GitHeaders.objectId(parent, "parent", cid));
		const author = next("author");
		if (author === void 0) throw new TypeError(`${cid}: it names no author after its tree and parents`);
		if (headers[at]?.name === "author") throw new TypeError(`${cid}: it names a second author`);
		const committer = next("committer");
		if (committer === void 0) throw new TypeError(`${cid}: it names no committer after its author`);
		return new GitCommit(object, {
			tree: GitHeaders.objectId(tree, "tree", cid),
			parents,
			author: GitHeaders.identity(author, "author", cid),
			committer: GitHeaders.identity(committer, "committer", cid),
			headers: headers.slice(at),
			message
		});
	}
	/** The tree the commit records. */
	get tree() {
		return new Cid(this.#tree);
	}
	/** The commits it follows, in their order; none for a root commit. */
	get parents() {
		return Object.freeze(this.#parents.map((parent) => new Cid(parent)));
	}
	/** Who wrote the change, and when. */
	get author() {
		return GitHeaders.copied(this.#author);
	}
	/** Who committed it, and when. */
	get committer() {
		return GitHeaders.copied(this.#committer);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitTree.ts
/**
* Purpose: a tree's entries are read as git wrote them, and a tree git's own
* check refuses for its structure is refused.
*
* Intention: uses {@link GitObject}; hands each entry's address out as a
* {@link Cid}. Its name checks stop at `.`, `..`, `.git` and a symbolic link
* `.gitmodules`, each spelled in ASCII: no check of a whole checkout's.
*/
var GitTree = class GitTree extends TypedSmartObject {
	#entries;
	constructor(object, entries) {
		super({ cid: object.address.cid });
		this.#entries = entries;
	}
	/**
	* The tree a git object holds. Refused, naming the fault, where the object is no tree, where git does not read it —
	* a mode without its space or not octal, an empty name, a name or an id cut short — and where `git fsck --strict`
	* reports an error of its own: a mode led by a zero, a name holding `/`, a name twice, entries out of git's order,
	* a name `.`, `..` or `.git` and a symbolic link `.gitmodules`, their ASCII letters in either case, the null id. A
	* mode git does not write is read as written, as fsck only warns of it.
	*/
	static of(object) {
		const cid = object.address.cid;
		if (object.type !== "tree") throw new TypeError(`${cid} is a ${object.type}, no tree`);
		const payload = object.payload;
		const entries = [];
		const names = /* @__PURE__ */ new Set();
		let previous;
		for (let at = 0; at < payload.length;) {
			const fault = (text) => /* @__PURE__ */ new TypeError(`${cid}: the entry at byte ${at} ${text}`);
			const space = payload.indexOf(32, at);
			if (space < 0) throw fault("has no space after its mode");
			const digits = payload.subarray(at, space);
			if (digits.length === 0 || !digits.every((byte) => byte >= 48 && byte <= 55)) throw fault("has no octal mode");
			const mode = GitTree.#ascii.decode(digits);
			if (mode[0] === "0") throw fault(`has the mode ${mode}, led by a zero`);
			const end = payload.indexOf(0, space + 1);
			if (end < 0) throw fault("has a name that ends nowhere");
			const name = payload.slice(space + 1, end);
			if (name.length === 0) throw fault("has an empty name");
			if (name.includes(47)) throw fault(`has a name holding '/'`);
			if (GitTree.#reserved(name)) throw fault(`has the name '${GitTree.#ascii.decode(name)}'`);
			if (GitTree.isSymbolicLink(mode) && GitTree.#spells(name, ".gitmodules")) throw fault(`is a symbolic link named '${GitTree.#ascii.decode(name)}'`);
			if (end + 21 > payload.length) throw fault("has an id cut short");
			const id = payload.subarray(end + 1, end + 21);
			if (id.every((byte) => byte === 0)) throw fault("has the null id");
			const seen = name.join();
			if (names.has(seen)) throw fault("has a name an entry before it has");
			names.add(seen);
			const key = GitTree.objectType(mode) === "tree" ? new Uint8Array([...name, 47]) : name;
			if (previous !== void 0 && GitTree.#compare(previous, key) > 0) throw fault(`stands out of git's order`);
			previous = key;
			entries.push({
				mode,
				name,
				cid: Cid.of("git-raw", "sha1", id).cid
			});
			at = end + 21;
		}
		return new GitTree(object, entries);
	}
	/** The address the tree was read by. */
	get address() {
		return new Cid(this.model.cid);
	}
	/**
	* The tree's entries in the order it holds them, which is git's order — each its mode, its name and the object it
	* names — each a copy of its own.
	*/
	get entries() {
		return Object.freeze(this.#entries.map((entry) => Object.freeze({
			mode: entry.mode,
			name: entry.name.slice(),
			address: new Cid(entry.cid)
		})));
	}
	/** The type of the object an entry of a mode names, as git's `object_type` reads it: a tree, a submodule's commit, otherwise a blob. */
	static objectType(mode) {
		const type = GitTree.#type(mode);
		return type === GitTree.#tree ? "tree" : type === GitTree.#gitlink ? "commit" : "blob";
	}
	/** Whether an entry of a mode is a symbolic link, as git's `S_ISLNK` reads it: a blob holding the link's target. */
	static isSymbolicLink(mode) {
		return GitTree.#type(mode) === GitTree.#symbolicLink;
	}
	static #typeBits = 61440;
	static #tree = 16384;
	static #symbolicLink = 40960;
	static #gitlink = 57344;
	static #type(mode) {
		return parseInt(mode.slice(-6), 8) & GitTree.#typeBits;
	}
	static #ascii = new TextDecoder();
	static #reserved(name) {
		return GitTree.#spells(name, ".") || GitTree.#spells(name, "..") || GitTree.#spells(name, ".git");
	}
	static #spells(name, text) {
		return name.length === text.length && name.every((byte, at) => {
			const code = text.charCodeAt(at);
			return byte === code || code >= 97 && code <= 122 && byte === code - 32;
		});
	}
	static #compare(a, b) {
		for (let at = 0; at < Math.min(a.length, b.length); at++) if (a[at] !== b[at]) return a[at] - b[at];
		return a.length - b.length;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/objects/GitSnapshot.ts
/**
* Purpose: the files one commit holds are read by their paths, each the
* object its tree names, and only the blocks on the path asked are read.
*
* Intention: uses a {@link ContentAddressed} store, which hands out only
* blocks matching their addresses, and reads them through
* {@link GitObject}, {@link GitCommit} and {@link GitTree}; whoever holds
* the commit's address hands it in, as `Workbench.described` does.
*/
var GitSnapshot = class GitSnapshot extends TypedSmartObject {
	#store;
	#commit;
	#root;
	/** The files of the commit at an address, read from a store. */
	constructor(store, commit) {
		super({ commit: commit.cid });
		this.#store = store;
		this.#commit = commit;
	}
	/** The commit it reads, fixed at its construction, so what it reports is what it reads. */
	get commit() {
		return this.#commit.cid;
	}
	/**
	* The entries of the tree at a path — `''` for the root, names joined by `/` — or none where the commit's tree names
	* no tree there. Refused as the store refuses a block on the way, and with a TypeError, naming the object, where an
	* object on the way is of another type than what names it: the commit's address, the commit's tree, an entry's mode.
	*/
	async entries(path) {
		return (await this.#tree(path))?.entries;
	}
	/**
	* The bytes of the regular file at a path, names joined by `/`, or none where the commit's tree names no file there
	* — a tree or a submodule's commit among them. Refused as {@link GitSnapshot.entries} refuses its folder, and with a
	* TypeError, naming the path, where its entry is a symbolic link or names an object that is no blob.
	*/
	async file(path) {
		const at = path.lastIndexOf("/");
		const entry = (await this.#tree(at === -1 ? "" : path.slice(0, at)))?.entries.find((each) => GitSnapshot.#name(each.name) === path.slice(at + 1));
		if (entry === void 0 || GitTree.objectType(entry.mode) !== "blob") return void 0;
		if (GitTree.isSymbolicLink(entry.mode)) throw new TypeError(`${this.#commit.cid}: ${path} is a symbolic link, no regular file`);
		const blob = await this.#object(entry.address);
		if (blob.type !== "blob") throw new TypeError(`${this.#commit.cid}: ${path} names a ${blob.type}, no blob`);
		return blob.payload;
	}
	async #tree(path) {
		this.#root ??= this.#object(this.#commit).then(async (commit) => {
			if (commit.type !== "commit") throw new TypeError(`${this.#commit.cid} names a ${commit.type}, no commit`);
			return GitTree.of(await this.#object(GitCommit.of(commit).tree));
		}).catch((error) => {
			this.#root = void 0;
			throw error;
		});
		let tree = await this.#root;
		for (const name of path === "" ? [] : path.split("/")) {
			const entry = tree.entries.find((each) => GitSnapshot.#name(each.name) === name);
			if (entry === void 0 || GitTree.objectType(entry.mode) !== "tree") return void 0;
			tree = GitTree.of(await this.#object(entry.address));
		}
		return tree;
	}
	async #object(address) {
		return GitObject.read(await this.#store.get(this.#store.location(address.cid)), address);
	}
	static #utf8 = new TextDecoder("utf-8", {
		fatal: true,
		ignoreBOM: true
	});
	static #name(bytes) {
		try {
			return GitSnapshot.#utf8.decode(bytes);
		} catch {
			return;
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/json/parsing.ts
/**
* Purpose: a boundary that reads JSON from a text reads it as a stored
* text is read, and refuses what fails in its own words, through code the
* tree holds once.
*
* Intention: used by each boundary that reads JSON from a text; each that
* parses hands its own refusal.
*
* The text `read` hands, as JSON; refused with `refusal` where reading it fails or it is no JSON, that failure as its
* cause.
*/
function parsed(read, refusal) {
	try {
		return JSON.parse(read());
	} catch (error) {
		throw new Error(refusal, { cause: error });
	}
}
/** The value as a JSON object; refused with `refusal` where it is anything else — an array, `null`, a string, a number or a boolean. */
function object(value, refusal) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error(refusal);
	return value;
}
/** The text as a stored one is read: UTF-8 decoding drops a leading byte order mark. */
function unmarked(text) {
	return text.startsWith("﻿") ? text.slice(1) : text;
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/Described.ts
/**
* Purpose: what one commit holds of a SmartObject — its descriptor and the
* files that descriptor names — is handed out only once every one of them
* is the file the descriptor names, read and checked as bytes.
*
* Intention: reads through a {@link GitSnapshot}, so all of it comes from
* one commit's tree and the host's files stay out of it; reads Descriptor's
* format, and hashes with the habitat's `crypto.subtle`, over SHA-256 as
* Descriptor's CIDs name it.
*/
var Described = class Described extends TypedSmartObject {
	#descriptor;
	#files;
	/**
	* What a commit holds of the SmartObject whose descriptor lies at a path in it, once the descriptor and every file
	* it names are read and each file matches the CID it names. The descriptor's `cid` names the file its `module`
	* names — `X.ts` or `X.tsx` beside the descriptor, with or without a leading `./` — and `<Class>.ts` beside it where
	* `module` is absent; its `reads` name files by paths relative to the descriptor, within the commit's tree. Each CID
	* is a raw file's over SHA-256; spellings of one path name one file, under one CID.
	*
	* Refused, naming the path, where the path names no descriptor or the commit holds none there, where the descriptor
	* is no UTF-8 JSON object of strings in Descriptor's format, where it names a path outside the commit's tree, a
	* `module` outside its folder, one file under two CIDs or a file the commit lacks, and where a file holds other bytes
	* than its CID names; refused with a TypeError, naming the path, where it names a symbolic link, and as the snapshot
	* refuses a block on the way.
	*/
	static async read(snapshot, path) {
		if (!/^(?:[^/]+\/)*[^/]+\.descriptor\.jsonld$/.test(path) || path.split("/").some((name) => name === "." || name === "..")) throw new Error(`${path} is no descriptor's path in a commit's tree, <path>/<Class>.descriptor.jsonld`);
		const commit = snapshot.commit;
		const text = await snapshot.file(path);
		if (text === void 0) throw new Error(`${commit} holds no descriptor at ${path}`);
		let json = "";
		const descriptor = object(parsed(() => json = unmarked(new TextDecoder("utf-8", { fatal: true }).decode(text)), `${path} holds no JSON`), `${path} holds no JSON object`);
		const named = Described.#named(path, descriptor);
		const files = /* @__PURE__ */ new Map();
		for (const [file, cid] of named) {
			const bytes = await snapshot.file(file);
			if (bytes === void 0) throw new Error(`${path} names ${file}, which ${commit} does not hold`);
			await Described.#check(file, bytes, cid);
			files.set(file, bytes);
		}
		const described = new Described({
			commit,
			path,
			files: Object.fromEntries(named)
		});
		described.#descriptor = json;
		described.#files = files;
		return described;
	}
	/** The commit it was read from, fixed as the bytes it holds are. */
	get commit() {
		return this.model.commit;
	}
	/** The descriptor's path in the commit's tree, fixed as the bytes it holds are. */
	get path() {
		return this.model.path;
	}
	/** Each file the descriptor names with the CID it was checked against, fixed as the bytes it holds are. */
	get files() {
		return this.model.files;
	}
	/** The descriptor as the commit holds it, parsed anew on each read, so a change to what it hands out stays there. */
	get descriptor() {
		return JSON.parse(this.#held().descriptor);
	}
	/** A copy of the checked bytes of a file the descriptor names, by its path in the commit's tree; none for another path. */
	file(path) {
		const bytes = this.#held().files.get(path);
		return bytes === void 0 ? void 0 : new Uint8Array(bytes);
	}
	#held() {
		if (this.#descriptor === void 0 || this.#files === void 0) throw new Error(`${this.model.path} at ${this.model.commit} was not read here: read it from its commit`);
		return {
			descriptor: this.#descriptor,
			files: this.#files
		};
	}
	static #named(path, descriptor) {
		const dir = path.slice(0, path.lastIndexOf("/") + 1);
		const named = /* @__PURE__ */ new Map();
		const name = (file, cid, as) => {
			if (typeof cid !== "string") throw new Error(`${path}: it ${as} under no CID`);
			const held = named.get(file);
			if (held !== void 0 && held !== cid) throw new Error(`${path} names ${file} under ${held} and under ${cid}`);
			named.set(file, cid);
		};
		const { cid, module, reads } = descriptor;
		if (cid !== void 0) {
			if (module === void 0) name(`${path.slice(0, -18)}.ts`, cid, "describes its module");
			else {
				if (typeof module !== "string") throw new Error(`${path}: its module is no path`);
				const file = Described.#within(path, dir, module, "names its module");
				if (!file.startsWith(dir)) throw new Error(`${path}: its module ${module} lies outside its folder`);
				if (file.slice(dir.length).includes("/") || !/\.tsx?$/.test(file)) throw new Error(`${path}: its module ${module} names no .ts or .tsx file beside it`);
				name(file, cid, "describes its module");
			}
		}
		if (reads !== void 0) {
			if (typeof reads !== "object" || reads === null || Array.isArray(reads)) throw new Error(`${path}: its reads is no object`);
			for (const [relative, read] of Object.entries(reads)) name(Described.#within(path, dir, relative, "reads"), read, `reads ${relative}`);
		}
		return named;
	}
	static #within(path, dir, relative, as) {
		const names = dir.split("/").slice(0, -1);
		for (const name of relative.split("/")) if (name === "..") {
			if (names.length === 0) throw new Error(`${path} ${as} ${relative}, outside the commit's tree`);
			names.pop();
		} else if (name === "") throw new Error(`${path} ${as} ${relative}, no path relative to it`);
		else if (name !== ".") names.push(name);
		return names.join("/");
	}
	static async #check(path, bytes, named) {
		let cid;
		try {
			cid = new Cid(named);
		} catch (error) {
			throw new Error(`${path} is named by ${named}, no CID`, { cause: error });
		}
		if (cid.codec !== "raw" || cid.hash !== "sha2-256") throw new Error(`${path} is named by ${named}, no CID of a raw file over SHA-256`);
		const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
		if (!same$1(digest, cid.digest)) throw new Error(`${path}: the commit holds ${Cid.of("raw", "sha2-256", digest).cid}, its descriptor names ${named}`);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/seedbank/Releases.ts
/**
* Purpose: decide which of a thing's versions or tags a ref names: its
* latest release, or the highest release within a range.
*
* Intention: the oField hook asks it over the names a workbench's `Tags` hold, the npm
* hook over a package's version folders, and `OFieldIri` reads the ranges a
* ref may name from it. It reads a version by SemVer 2.0, a range as npm
* does.
*/
var Releases = class Releases extends TypedSmartObject {
	/** A range a ref may name: `^X[.Y[.Z]]` or `~X.Y[.Z]`, its parts without leading zeros and at most 15 digits. */
	static range = /^(?:\^(0|[1-9]\d{0,14})(?:\.(0|[1-9]\d{0,14})(?:\.(0|[1-9]\d{0,14}))?)?|~(0|[1-9]\d{0,14})\.(0|[1-9]\d{0,14})(?:\.(0|[1-9]\d{0,14}))?)$/;
	/**
	* The highest stable one — `X.Y.Z` or `vX.Y.Z`, each part at most 15 digits, by SemVer 2.0 precedence, as named; a
	* pre-release or any other tag never is.
	*/
	get latest() {
		return this.#highest();
	}
	/**
	* The tag or sha a ref names: the latest release for none or `latest`, the highest within a range for one, the ref
	* itself otherwise; none where no release is there to name.
	*/
	named(ref) {
		if (ref === void 0 || ref === "latest") return this.latest;
		return Releases.range.test(ref) ? this.within(ref) : ref;
	}
	/**
	* The highest stable one within a range, as named — `^X[.Y[.Z]]` up to the next change of its first part that is
	* not zero, or of its last given part where all are zero; `~X.Y[.Z]` up to the next minor. None where none is
	* within it; refused where the range is none of these.
	*/
	within(range) {
		return this.#highest(Releases.#bounds(range));
	}
	#highest(bounds) {
		let highest;
		for (const tag of this.model) {
			const match = STABLE.exec(tag);
			if (match === null) continue;
			const version = match.slice(1).map(Number);
			if (bounds !== void 0 && (Releases.#higher(bounds[0], version) || !Releases.#higher(bounds[1], version))) continue;
			if (highest === void 0 || Releases.#higher(version, highest.version)) highest = {
				tag,
				version
			};
		}
		return highest?.tag;
	}
	static #bounds(range) {
		const match = Releases.range.exec(range);
		if (match === null) throw new Error(`no range: ${range}, but ^X[.Y[.Z]] or ~X.Y[.Z]`);
		const caret = match[1] !== void 0;
		const given = (caret ? match.slice(1, 4) : match.slice(4, 7)).filter((part) => part !== void 0).map(Number);
		const lower = [
			0,
			1,
			2
		].map((index) => given[index] ?? 0);
		const nonZero = given.findIndex((part) => part !== 0);
		const moves = caret ? nonZero === -1 ? given.length - 1 : nonZero : 1;
		return [lower, lower.map((part, index) => index < moves ? part : index === moves ? part + 1 : 0)];
	}
	static #higher(version, than) {
		const at = version.findIndex((part, index) => part !== than[index]);
		return at !== -1 && version[at] > than[at];
	}
};
const STABLE = /^v?(0|[1-9]\d{0,14})\.(0|[1-9]\d{0,14})\.(0|[1-9]\d{0,14})$/;
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/OFieldIri.ts
/**
* Purpose: identify a SmartObject, or a version of it, the same way wherever
* it is stored.
*
* Intention: realizes the IRI of a JSON-LD node's `@id` and `@type`; each
* graph resolves it to its own address, such as a path, a hash or a CID.
*/
var OFieldIri = class OFieldIri extends TypedSmartObject {
	/** Parses a 0field IRI, or takes its parts; refuses either when it is not one, naming the fault. */
	constructor(uri) {
		super(typeof uri === "string" ? parts(uri) : uri);
		this.#refuseUnlessCanonical(uri);
	}
	/**
	* The 0field IRI an IRI is; none where it is no 0field IRI, or none in canonical form.
	*/
	static of(iri) {
		if (!iri.startsWith(SCHEME)) return void 0;
		try {
			return new OFieldIri(iri);
		} catch {
			return;
		}
	}
	/**
	* The 0field IRI a workbench names itself by in its `@id`, `0field://<namespace>/<Name>`; none for anything else: no
	* string, no 0field IRI, an npm package, or one naming a source, a ref or a subpath.
	*/
	static ofWorkbench(id) {
		const iri = typeof id === "string" ? OFieldIri.of(id) : void 0;
		if (iri === void 0) return void 0;
		const { namespace, source, ref, subpath } = iri.model;
		return namespace === "npm" || source !== void 0 || ref !== void 0 || subpath !== void 0 ? void 0 : iri;
	}
	/**
	* Whether a reference names its scheme, so it is read as it stands rather than against a base: a 0field IRI, whose
	* scheme starts with a digit, or any reference whose scheme RFC 3986 reads, a letter first. A URL parser takes
	* `0field://…` against its base as a path below it.
	*/
	static isAbsolute(reference) {
		return reference.startsWith(SCHEME) || /^[A-Za-z][A-Za-z\d+.-]*:/.test(reference);
	}
	/** An IRI as it names no ref: a 0field IRI without its ref, anything else — no 0field IRI — as it stands. */
	static unpinned(iri) {
		const uri = OFieldIri.of(iri);
		if (uri === void 0) return iri;
		const { ref: _ref, ...rest } = uri.model;
		return new OFieldIri(rest).toString();
	}
	/**
	* Whether a ref is a data ref — under `refs/` and no branch — which holds what is stored as data, never code to run;
	* a ref read with what follows it, as a path continues it, is told apart as the ref alone.
	*/
	static isDataRef(ref) {
		return ref !== void 0 && ref.startsWith("refs/") && !ref.startsWith("refs/heads/");
	}
	/** Whether a ref pins what it names — a sha, a version or a range of versions — where any other ref names a head that moves. */
	static isPinned(ref) {
		if (ref === void 0) return false;
		return /^[0-9a-f]{40}$/.test(ref) || Releases.range.test(ref) || new Releases([ref]).latest === ref;
	}
	/**
	* The 0field IRI a reference naming no scheme names, read against this one as RFC 3986 resolves it — `//`, `/`, `.`
	* and `..` as they read there — with every part kept as written, a range and what a URL would percent-encode among
	* them. A fragment is cut before it is resolved, as no 0field IRI has one; no 0field IRI has a query either, so a `?`
	* is part of the path. Refused, naming the fault, where it names no 0field IRI in canonical form.
	*/
	resolve(reference) {
		const unfragmented = reference.split("#")[0];
		if (unfragmented === "") return this;
		if (unfragmented.startsWith("//")) {
			const root = unfragmented.indexOf("/", 2);
			return new OFieldIri(root === -1 ? `0field:${unfragmented}` : `0field:${unfragmented.slice(0, root)}${join(withoutDotSegments(unfragmented.slice(root).split("/").slice(1).map(plain$1)))}`);
		}
		const printed = this.toString();
		const root = printed.indexOf("/", SCHEME.length);
		if (unfragmented.startsWith("/")) return new OFieldIri(`${printed.slice(0, root)}${join(withoutDotSegments(unfragmented.split("/").slice(1).map(plain$1)))}`);
		const kept = withoutDotSegments([...[{
			text: "",
			head: true
		}, ...this.model.subpath?.split("/").map(plain$1) ?? []].slice(0, -1), ...unfragmented.split("/").map(plain$1)]);
		if (kept[0]?.head !== true) return new OFieldIri(`${printed.slice(0, root)}${join(kept)}`);
		const rest = kept.slice(1).map(({ text }) => text);
		return new OFieldIri({
			...this.model,
			subpath: rest.join("/")
		});
	}
	toString() {
		const { namespace, name, ref, subpath } = this.model;
		const from = this.#from();
		if (ref === void 0) return `${SCHEME}${from}${namespace}/${name}${subpath === void 0 ? "" : `/${subpath}`}`;
		const inside = subpath === void 0 ? ref.includes("/") ? ":" : "" : `:${subpath}`;
		return `${SCHEME}${from}${namespace}/${name}@${ref.replaceAll("%", "%25")}${inside}`;
	}
	#refuseUnlessCanonical(uri) {
		if (typeof this.model !== "object" || this.model === null) throw new TypeError("a 0field URI model is an object");
		const printed = this.toString();
		if (typeof uri === "string") {
			if (printed !== uri) throw new TypeError(`not in canonical form, which is ${printed}: ${uri}`);
			return;
		}
		const again = parts(printed);
		const given = this.model;
		const differing = [.../* @__PURE__ */ new Set([...Object.keys(again), ...Object.keys(given)])].find((key) => again[key] !== given[key]);
		if (differing !== void 0) throw new TypeError(`${differing} is not a part as given: ${JSON.stringify(uri)}`);
	}
	#from() {
		const { source } = this.model;
		return source === void 0 ? "" : `${source.replaceAll("%", "%25").replaceAll("/", "%2F")}:`;
	}
};
const SCHEME = "0field://";
const RANGE = /[\^~*\s]/;
function parts(uri) {
	const refuse = (fault) => {
		throw new TypeError(`${fault}: ${uri}`);
	};
	if (!uri.startsWith(SCHEME)) refuse("not a 0field URI");
	const rest = uri.slice(9);
	const slash = rest.indexOf("/");
	if (slash === -1) refuse("no name");
	const authority = rest.slice(0, slash);
	const colon = authority.lastIndexOf(":");
	const source = colon === -1 ? void 0 : decoded(authority.slice(0, colon), refuse);
	const namespace = authority.slice(colon + 1);
	if (source === "") refuse("empty source");
	if (namespace === "") refuse("no namespace");
	const tail = rest.slice(slash + 1);
	const scoped = namespace === "npm" && tail.startsWith("@");
	const scope = scoped ? tail.indexOf("/") : -1;
	if (scoped && scope === -1) refuse("a scope is no name");
	const ends = tail.slice(scope + 1).search(/[@/]/);
	const name = tail.slice(0, ends === -1 ? tail.length : scope + 1 + ends);
	if (name.split("/").some((segment) => segment === "" || segment === "@")) refuse("no name");
	const after = tail.slice(name.length);
	let refText;
	let path;
	if (after.startsWith("/")) path = after.slice(1);
	else if (after !== "") {
		const text = after.slice(1);
		const colon = text.indexOf(":");
		const cut = colon === -1 ? text.indexOf("/") : colon;
		refText = cut === -1 ? text : text.slice(0, cut);
		path = cut === -1 ? void 0 : text.slice(cut + 1);
		if (colon !== -1 && path === "") path = void 0;
	}
	const ref = refText === void 0 ? void 0 : decoded(refText, refuse);
	if (ref === "") refuse("empty ref");
	if (ref?.includes(":")) refuse("a git ref holds no colon");
	if (ref !== void 0 && RANGE.test(ref) && !Releases.range.test(ref)) refuse("a range is a ref only as ^X[.Y[.Z]] or ~X.Y[.Z]");
	if (path?.split("/").some((segment) => segment === "" || segment === "." || segment === "..")) refuse("bad subpath");
	const subpath = path;
	return {
		...source === void 0 ? {} : { source },
		namespace,
		name,
		...ref === void 0 ? {} : { ref },
		...subpath === void 0 ? {} : { subpath }
	};
}
const plain$1 = (text) => ({
	text,
	head: false
});
const join = (segments) => `/${segments.map(({ text }) => text).join("/")}`;
function withoutDotSegments(segments) {
	const kept = [];
	for (const segment of segments) if (segment.text === "..") kept.pop();
	else if (segment.text !== ".") kept.push(segment);
	const last = segments.at(-1)?.text;
	if (last === "." || last === "..") kept.push(plain$1(""));
	return kept;
}
function decoded(part, refuse) {
	try {
		return decodeURIComponent(part);
	} catch {
		return refuse("bad percent-encoding");
	}
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/Workbench.ts
/**
* Purpose: say what stands under one SmartObject's name — its domain, in its
* own words — in one stored node that is also the dictionary its nodes name.
*
* Intention: a workbench is all that stands under one name. Its
* model is what is stored — its `@id`, its own `@context`, the dictionary of
* its words, and the descriptors of its `classes`; the working tree it is
* read from on this host is no part of it, so a stored one has none. It is
* the {@link GitRepository} that reads that tree, and uses the
* {@link GitModules} of its submodules; it hands out what a commit of it holds
* of one SmartObject as {@link Described}, read through a {@link GitSnapshot}
* of its blocks; the oField hook asks it for its own
* working tree and a SmartObject's checkout, and a storage that realizes
* one for a persistence names it by an `@id`, so a model relates to it as
* to any SmartObject. `JsonLd` reads and writes it as
* the one node that carries its own `@context`. It is made, checked,
* upgraded, watched and carried by the {@link WorkbenchTools} a program
* registers, Core when it loads.
*/
var Workbench = class Workbench extends GitRepository {
	/** The IRI of the type of a workbench node. */
	static type = "0field://metatrom-ag/Manu/Workbench";
	static #tools;
	/** Registers the tools {@link Workbench.create} and each workbench's `check`, `upgrade`, `watch`, `carry` and `readToken` delegate to; called by Core when it loads. */
	static useTools(tools) {
		Workbench.#tools = tools;
	}
	/** A new workbench named `name`, from a template where one is named, made by the registered tools; the lines they report. */
	static async create(name, template) {
		return Workbench.#registered().create(name, template);
	}
	static #registered() {
		if (Workbench.#tools === void 0) throw new Error("no tools work on a workbench: load 0field://metatrom-ag/Core, which registers them");
		return Workbench.#tools;
	}
	/** A workbench of the model a node stored it as, or one read from the working tree at a folder. */
	constructor(model = {}, folder) {
		super(folder, model);
	}
	/** The workbench at a folder, named by `id` where a persistence restores it. */
	static at(folder, id) {
		return new Workbench(id === void 0 ? {} : { "@id": id }, folder);
	}
	/** The address of the file a workbench named by an `@id` is stored in: `workbench.jsonld` in the root that `@id` names. */
	static stored(id) {
		const named = OFieldIri.of(id);
		if (named !== void 0) return new OFieldIri({
			...named.model,
			subpath: "workbench.jsonld"
		}).toString();
		return `${id.replace(/\/+$/, "")}/workbench.jsonld`;
	}
	/**
	* The descriptor paths a `workbench.jsonld` lists in `classes`, read from its raw JSON value: none where it lists
	* none; refused with `refusal` where it is anything but a list of strings.
	*/
	static descriptorPaths(classes, refusal) {
		if (classes === void 0) return [];
		if (!Array.isArray(classes) || !classes.every((each) => typeof each === "string")) throw new Error(refusal);
		return classes;
	}
	/**
	* The repository of the nearest `.gitmodules` or `.git` at or above a folder, so a dependency answers from its own,
	* as git's recursive submodules do.
	*/
	static above(folder) {
		if (folder === void 0) return void 0;
		const found = [folder, ...folder.ancestors].find((entry) => isFolder(entry) && (entry.file(".gitmodules").exists || entry.folder(".git").exists || entry.file(".git").exists));
		return found === void 0 ? void 0 : Workbench.at(found);
	}
	/**
	* Its own working tree, at whatever its HEAD names — a branch or a detached sha — where a SmartObject is the one it
	* {@link Workbench.names}; none for another.
	*/
	own(id) {
		return this.names(id) ? this.folder : void 0;
	}
	/**
	* Whether this repository is the one a SmartObject, `<namespace>/<Name>`, names: by the `@id` of its root's
	* `workbench.jsonld`, or, where that names none, by its `origin` remote.
	*/
	names(id) {
		return id === (this.#named ?? this.originId);
	}
	/** The branch of a SmartObject's one checkout; none where it has none, refused where it has several, so a ref is named. */
	branch(id) {
		const branches = this.#branches(id);
		if (branches.length > 1) throw new Error(`${id} is checked out on ${branches.join(", ")} in ${this.path}: name a ref`);
		return branches[0];
	}
	/**
	* The checkout of a SmartObject's branch: its own working tree for its own SmartObject on the branch checked out
	* here, elsewhere `dependencies/<namespace>/<Name>/<branch>/` where git lists it — as a submodule in `.gitmodules`,
	* or as one of this repository's worktrees, which is how its own hidden refs are checked out; none where git lists
	* it neither.
	*/
	checkout(id, branch) {
		if (this.names(id) && branch === this.head) return this.folder;
		return this.#branches(id).includes(branch) ? this.folder.folder(`dependencies/${id}/${branch}`) : void 0;
	}
	/**
	* Its version: the one its model names, otherwise the one its root's `workbench.jsonld` names, as Descriptor's Generator
	* writes it; none where neither names one as text, and refused, as its working tree is, where its model names none
	* and it has no tree on this host.
	*/
	get version() {
		if (this.model.version !== void 0) return this.model.version;
		const version = this.#node?.version;
		return typeof version === "string" ? version : void 0;
	}
	/**
	* The module hooks its model names, otherwise those its root's `workbench.jsonld` names; none where neither does.
	* Refused, naming the file, where they are no list of addresses.
	*/
	get hooks() {
		const hooks = this.model.hooks ?? this.#node?.hooks;
		if (hooks === void 0) return [];
		if (!Array.isArray(hooks) || !hooks.every((hook) => typeof hook === "string")) throw new Error(`hooks is a list of module addresses: ${this.folder.file("workbench.jsonld").path}`);
		return hooks;
	}
	/**
	* How every program in a process started from its tree reports a failed start or stop: as its model names it, otherwise as its root's
	* `workbench.jsonld` does; `causes` where neither names it. Refused, naming the value and the file, where it is
	* neither `causes` nor `stacks`.
	*/
	get failures() {
		const failures = this.model.failures ?? this.#node?.failures;
		if (failures === void 0) return "causes";
		if (failures !== "causes" && failures !== "stacks") throw new Error(`failures is "causes" or "stacks", not ${JSON.stringify(failures)}: ${this.folder.file("workbench.jsonld").path}`);
		return failures;
	}
	get #node() {
		const file = this.folder.file("workbench.jsonld");
		return file.exists ? file.readJsonObject() : void 0;
	}
	get #named() {
		const id = this.#node?.["@id"];
		const named = typeof id === "string" ? OFieldIri.of(id)?.model : void 0;
		return named === void 0 ? void 0 : `${named.namespace}/${named.name}`;
	}
	#branches(id) {
		const prefix = `dependencies/${id}/`;
		const paths = [...new GitModules(this.folder.file(".gitmodules")).paths, ...this.#worktrees()].map((path) => path.replace(/^(\.\/)+/, "").replace(/\/+$/, ""));
		return [...new Set(paths.filter((path) => path.startsWith(prefix)).map((path) => path.slice(prefix.length)))];
	}
	/**
	* What a commit of this repository holds of the SmartObject whose descriptor lies at a path in its tree — the
	* descriptor and the files it names, each checked — read from its blocks alone. Refused as {@link Described.read}
	* refuses, and, naming the repository, where it has no git dir.
	*/
	async described(commit, descriptor) {
		const blocks = this.blocks;
		if (blocks === void 0) throw new Error(`${this.path} has no git dir to read ${commit.cid} from`);
		return Described.read(new GitSnapshot(blocks, commit), descriptor);
	}
	/** The lines the registered tools report checking it. */
	async check() {
		return Workbench.#registered().check(this);
	}
	/** The lines the registered tools report upgrading it to what `uri` names. */
	upgrade(uri) {
		return Workbench.#registered().upgrade(this, uri);
	}
	/** Watches it, through the registered tools. */
	watch() {
		Workbench.#registered().watch(this);
	}
	/** Carries the newest `0field.js`, or the one `ref` names, into it through the registered tools; what they carried. */
	async carry(ref) {
		return Workbench.#registered().carry(this, ref);
	}
	/** What the registered tools answer for the read token `token`, passed on to them. */
	async readToken(token) {
		return Workbench.#registered().readToken(token);
	}
	/**
	* The SmartObject this repository develops, `<namespace>/<Name>`: the one the URL of its `origin` remote names; where
	* that names none — no origin, a path as `git clone <path>` writes it, or a `file://` URL — the one the `@id` of its
	* root's `workbench.jsonld` names in oField; none where neither names one. Refused, naming that file, where the origin
	* names none and the file is no JSON object.
	*/
	get id() {
		return this.originId ?? this.#named;
	}
	/**
	* The SmartObject the URL of its `origin` remote names, `<namespace>/<Name>`, whatever its root's `workbench.jsonld`
	* holds; none where it has no origin, or one on this host — a path as `git clone <path>` writes
	* it, or a `file://` URL.
	*/
	get originId() {
		const url = this.remote("origin");
		if (url === void 0 || Workbench.#local(url)) return void 0;
		const named = /[/:]([^/:]+)\/([^/:]+?)(?:\.git)?\/*$/.exec(url);
		return named === null ? void 0 : `${named[1]}/${named[2]}`;
	}
	static #local(url) {
		if (/^file:\/\//i.test(url) || /^[A-Za-z]:[\\/]/.test(url)) return true;
		const colon = url.indexOf(":");
		const slash = url.indexOf("/");
		return colon === -1 || slash !== -1 && slash < colon;
	}
	#worktrees() {
		return this.worktrees.flatMap(({ name, path: worktree }) => {
			const at = worktree.lastIndexOf("/dependencies/");
			if (at === -1) return [];
			const path = worktree.slice(at + 1);
			const named = new GitRepository(this.folder.folder(path)).pointer;
			return named !== void 0 && named.replace(/\/+$/, "").endsWith(`/worktrees/${name}`) ? [path] : [];
		});
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/graphs/GraphNode.ts
/**
* Purpose: give every graph its operations once.
*
* Intention: a graph's node, as graph theory has it, with no node chosen
* as root; asks its realization for only its neighbours, the nodes one
* edge away. A SmartObject, its model the realization's.
*/
var GraphNode = class extends TypedSmartObject.Class {
	/** Whether `other` is this node; realizations that hand out fresh objects for one node compare their identity. */
	is(other) {
		return other === this;
	}
	/** Every other node a path leads to, each once, nearest first; lazy, so a large graph is read only as far as asked. */
	*reachable() {
		const start = this;
		const seen = [start];
		const queue = [start];
		for (let node = queue.shift(); node !== void 0; node = queue.shift()) for (const neighbour of node.neighbours) {
			if (seen.some((known) => known.is(neighbour))) continue;
			seen.push(neighbour);
			queue.push(neighbour);
			yield neighbour;
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/graphs/RootedTreeNode.ts
/**
* Purpose: give every rooted tree its operations once.
*
* Intention: a tree's node, as graph theory has it — a {@link GraphNode}
* with one node chosen as root, so its neighbours are a parent and
* children; asks its realization for only those two.
*/
var RootedTreeNode = class extends GraphNode {
	get neighbours() {
		const parent = this.parent;
		return parent === void 0 ? this.children : [parent, ...this.children];
	}
	/** The parent, then each ancestor up to the root, nearest first. */
	get ancestors() {
		const ancestors = [];
		for (let node = this.parent; node !== void 0; node = node.parent) ancestors.push(node);
		return ancestors;
	}
	get root() {
		return this.ancestors.at(-1) ?? this;
	}
	get siblings() {
		return this.parent?.children.filter((node) => !node.is(this)) ?? [];
	}
	get depth() {
		return this.ancestors.length;
	}
	get isLeaf() {
		return this.children.length === 0;
	}
	/** Every node below, pre-order: a node before its children; lazy, so a large tree is read only as far as asked. */
	*descendants() {
		for (const child of this.children) {
			yield child;
			yield* child.descendants();
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/Entry.ts
/**
* Purpose: name what a store holds, whatever holds the store.
*
* Intention: a node of the file system's rooted tree — a {@link File} or a
* {@link Folder}, siblings, so neither has to fake a promise of the other;
* each habitat realizes reading them.
*/
var Entry = class extends RootedTreeNode {
	/** The entry at a POSIX path. The model holds only the path, so it can travel; the content is read by the habitat's code. */
	constructor(path) {
		super({ path });
	}
	get path() {
		return this.model.path;
	}
	get name() {
		return this.path.slice(this.path.lastIndexOf("/") + 1);
	}
	get parent() {
		if (this.path === "/") return void 0;
		const at = this.path.lastIndexOf("/");
		if (at === -1) return void 0;
		return this.folderAt(at === 0 ? "/" : this.path.slice(0, at));
	}
	/** Whether another entry has the same path, which makes it the same node. */
	is(other) {
		return other.path === this.path;
	}
	/** The {@link Folder} at an absolute path, of this entry's own realization — on another drive as well, where the host has drives. */
	at(path) {
		return this.folderAt(path);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/file-system/ReadOnlyNodeFile.ts
/**
* Purpose: read a file on disk.
*
* Intention: realizes {@link File} over `node:fs`, which Node, Deno and Bun
* all implement, so one realization serves all three.
*/
var ReadOnlyNodeFile = class extends Entry {
	get children() {
		return [];
	}
	readText() {
		return new TextDecoder().decode(this.read());
	}
	readJson() {
		return parsed(() => this.readText(), `not JSON: ${this.path}`);
	}
	readJsonObject() {
		return object(this.readJson(), `not a JSON object: ${this.path}`);
	}
	get exists() {
		return standing(this.path)?.isFile() ?? false;
	}
	read() {
		return fs().readFileSync(this.path);
	}
	head(length) {
		const file = fs().openSync(this.path, "r");
		try {
			const bytes = new Uint8Array(length);
			return bytes.subarray(0, fs().readSync(file, bytes, 0, length, 0));
		} finally {
			fs().closeSync(file);
		}
	}
	folderAt(path) {
		return new ReadOnlyNodeFolder(path);
	}
};
/** `node:fs`, not imported, so this file still loads where node:fs does not exist. */
const fs = () => process.getBuiltinModule("node:fs");
/** What stands at `path`, its last link unfollowed; none where nothing does, a file on the way to it among them. */
function standing(path) {
	try {
		return fs().lstatSync(path, { throwIfNoEntry: false });
	} catch (error) {
		if (error.code === "ENOTDIR") return void 0;
		throw error;
	}
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/file-system/ReadOnlyNodeFolder.ts
/**
* Purpose: read a folder on disk.
*
* Intention: realizes {@link Folder} over `node:fs`, which Node, Deno and Bun
* all implement, so one realization serves all three; it speaks the host's
* path notation and the `file:` URL a runtime loads by.
*/
var ReadOnlyNodeFolder = class ReadOnlyNodeFolder extends Entry {
	/**
	* The folder at a path in the host's own notation — relative to the working folder, or absolute — holding the POSIX
	* path every {@link Entry} holds.
	*/
	static native(path) {
		const { resolve, sep } = process.getBuiltinModule("node:path");
		return new ReadOnlyNodeFolder(resolve(path).split(sep).join("/"));
	}
	/** The entry a `file:` URL names, as a folder of this realization — its `parent` is the folder holding it. */
	static fromUrl(url) {
		return ReadOnlyNodeFolder.native(process.getBuiltinModule("node:url").fileURLToPath(url));
	}
	/** The `file:` URL an entry's path is loaded by. */
	static urlOf(entry) {
		return process.getBuiltinModule("node:url").pathToFileURL(entry.path).href;
	}
	get exists() {
		return standing(this.path)?.isDirectory() ?? false;
	}
	get entries() {
		if (!this.exists) return [];
		return fs().readdirSync(this.path, { withFileTypes: true }).flatMap((entry) => entry.name.includes("\\") ? [] : entry.isDirectory() ? [this.folder(entry.name)] : entry.isFile() ? [this.file(entry.name)] : []);
	}
	get children() {
		return this.entries;
	}
	child(path) {
		const names = path.split("/");
		if (path.startsWith("/") || names.some((name) => name === "" || name === "." || name === "..")) throw new Error(`not a path inside ${this.path}: ${path}`);
		const separating = names.find((name) => name.includes("\\"));
		if (separating !== void 0) throw new Error(`a name holding \\ is no name inside ${this.path}: ${separating}`);
		return this.path === "/" ? `/${path}` : `${this.path}/${path}`;
	}
	/** This folder by its real path, every link on the way followed, so one folder under two paths is one; refused where there is none. */
	get real() {
		return ReadOnlyNodeFolder.native(fs().realpathSync(this.path));
	}
	file(path) {
		return new ReadOnlyNodeFile(this.child(path));
	}
	folder(path) {
		return new ReadOnlyNodeFolder(this.child(path));
	}
	folderAt(path) {
		return new ReadOnlyNodeFolder(path);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/loading/ModuleHookChain.ts
/**
* Purpose: let loading in any habitat be extended by hooks.
*
* Intention: uses {@link ModuleHook}s; each kernel — Node's, Bun's, the
* browser's — carries one chain and hands each import to it, and
* `OField` hands it to a program as `hooks`.
*/
var ModuleHookChain = class extends TypedSmartObject {
	#hooks = [];
	constructor() {
		super({ hooks: [] });
	}
	/** Puts a hook in use after those already in use, its name kept in the model. */
	use(hook) {
		this.#hooks.push(hook);
		this.update({ hooks: [...this.model.hooks, hook.name] });
	}
	/**
	* The first URL a hook resolves the specifier to, the hooks asked in the order they were put in use; `undefined` where
	* none does.
	*/
	resolve(specifier, parentURL) {
		for (const hook of this.#hooks) {
			const url = hook.resolve?.(specifier, parentURL);
			if (url !== void 0) return url;
		}
	}
	/**
	* The URL an import resolves to, as {@link ModuleHookChain.resolve} names it; refused, naming the specifier, where it
	* is written in a scheme a hook in use names and no hook answers it, as no runtime resolves such a scheme itself.
	* A kernel asks it for each import its runtime hands it.
	*/
	resolveImport(specifier, parentURL) {
		const url = this.resolve(specifier, parentURL);
		if (url === void 0 && this.#hooks.some((hook) => hook.schemes?.some((scheme) => specifier.startsWith(`${scheme}:`)))) throw new Error(`no module resolves ${specifier}`);
		return url;
	}
	/**
	* Where an address lies, read from an anchor: a URL or a 0field IRI as the hooks resolve it, where one does; a
	* Windows path from its drive letter, `C:\x.ts` or `C:/x.ts`, as the file it names; any other path read from the
	* anchor. Refused, naming the address, where it names a data ref ({@link OFieldIri.isDataRef}): a data ref holds data,
	* and code runs from a branch, a tag or a release.
	*/
	locate(address, anchor) {
		if (OFieldIri.isDataRef(OFieldIri.of(address)?.model.ref)) throw new Error(`nothing runs from a data ref: ${address}`);
		const located = /^[A-Za-z]:[\\/]/.test(address) ? new URL(`file:///${address.replaceAll("%", "%25").replaceAll("#", "%23").replaceAll("\\", "/")}`).href : OFieldIri.isAbsolute(address) ? address : new URL(address, anchor).href;
		return this.resolve(located, anchor) ?? located;
	}
	/**
	* The URL of the module a type IRI names, `<type>.ts` as the hooks resolve it from a parent, otherwise `<type>.tsx`,
	* a class written in TSX, where no hook answers for `<type>.ts`; refused before anything resolves where the type
	* names a data ref — a ref under `refs/` that is no branch — as what is stored as data never runs, refused as a hook
	* refuses either, and refused naming `<type>.ts` where no hook answers for either.
	*/
	moduleOf(type, parentURL) {
		if (OFieldIri.isDataRef(OFieldIri.of(type)?.model.ref)) throw new Error(`no class is loaded from a data ref: ${type}`);
		const url = this.resolve(`${type}.ts`, parentURL) ?? this.resolve(`${type}.tsx`, parentURL);
		if (url === void 0) throw new Error(`no module resolves ${type}.ts`);
		return url;
	}
	/** The first source a hook loads the URL as, the hooks asked in the order they were put in use; `undefined` where none does. */
	load(url) {
		for (const hook of this.#hooks) {
			const module = hook.load?.(url);
			if (module !== void 0) return module;
		}
	}
	/**
	* Hands a specifier's final resolution to every hook that observes. A kernel calls it however the specifier was
	* reached, by a hook or by the environment's own, so a hook that only watches need not resolve anything itself to
	* see it.
	*/
	observe(url) {
		for (const hook of this.#hooks) hook.observe?.(url);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/browser/BrowserOFieldHook.ts
/**
* Purpose: load a SmartObject by its 0field IRI in a tab.
*
* Intention: realizes {@link ModuleHook} for the `0field` scheme, which no
* browser imports, by naming the URL a web server serves the file at: the
* IRI's own path below the base its model names, and reads such a URL
* naming a ref back as its IRI for the tab's `BrowserStorage`. A
* browser extension, or anything else that reaches a tab's
* {@link ModuleHookChain}, answers in its place by coming first.
*/
var BrowserOFieldHook = class extends TypedSmartObject {
	name = "0field";
	schemes = ["0field"];
	/**
	* The URL of the file a 0field IRI names, exact in case: `0field://<namespace>/<Name>[@<ref>]:<subpath>` at
	* `<base><namespace>/<Name>[@<ref>]/<subpath>`, the ref one segment however many slashes it holds, and `<Name>.ts`
	* where it names no subpath. `0field://npm/…` it passes on.
	*/
	resolve(specifier) {
		if (!specifier.startsWith("0field:")) return void 0;
		const { namespace, name, ref, subpath } = new OFieldIri(specifier).model;
		if (namespace === "npm") return void 0;
		const tree = ref === void 0 ? name : `${name}@${encodeURIComponent(ref)}`;
		return new URL(`${namespace}/${tree}/${subpath ?? `${name}.ts`}`, this.model.base).href;
	}
	/**
	* The 0field IRI a URL below its base names a file of a tree at a ref by, as {@link BrowserOFieldHook.resolve} names
	* it read back: `<base><namespace>/<Name>@<ref>/<subpath>` as `0field://<namespace>/<Name>@<ref>:<subpath>`, so what
	* is read there keeps its ref; none for a URL elsewhere, one naming no ref or no file, one with a query, which the
	* IRI would drop, or one no 0field IRI holds.
	*/
	iriOf(url) {
		if (!url.startsWith(this.model.base) || new URL(url).search !== "") return void 0;
		const [namespace, tree, ...subpath] = new URL(url).pathname.slice(new URL(this.model.base).pathname.length).split("/");
		if (namespace === void 0 || namespace === "npm" || tree === void 0 || subpath.length === 0 || subpath.join("") === "") return void 0;
		const at = tree.indexOf("@");
		if (at === -1) return void 0;
		try {
			return new OFieldIri({
				namespace,
				name: tree.slice(0, at),
				ref: decodeURIComponent(tree.slice(at + 1)),
				subpath: subpath.map(decodeURIComponent).join("/")
			}).toString();
		} catch {
			return;
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/browser/BrowserStorage.ts
/**
* Purpose: find what a SmartObject is stored as, from a tab.
*
* Intention: realizes the {@link Storage} a Persistence uses over the
* browser's `fetch`, which reads only by waiting: a 0field IRI at the URL
* the tab's {@link ModuleHookChain} names for it, a URL naming a file at a
* ref as the 0field IRI its {@link BrowserOFieldHook} reads it back as, so
* what is read there keeps its ref, any other address as a URL read from
* the place it anchors to, and a folder as its server lists
* it. What a read fetched, the tab's kernel keeps for the reads that answer
* at once.
*/
var BrowserStorage = class extends TypedSmartObject {
	#hooks;
	#fetched;
	#named;
	/**
	* Over the chain a 0field IRI resolves through, the texts the tab's reads have fetched, by location, and the hook
	* that reads a URL back as the 0field IRI it names a file of, where the tab has one.
	*/
	constructor(model, hooks, fetched, named) {
		super(model);
		this.#hooks = hooks;
		this.#fetched = fetched;
		this.#named = named;
	}
	/**
	* The location an address names: a 0field IRI in canonical form, any other address as the URL it names from the
	* anchor, or the 0field IRI that URL names a file at a ref by, where its hook reads one back; a fragment dropped.
	*/
	location(address) {
		if (address === "") throw new Error("an empty address names no model");
		const located = address.split("#")[0];
		if (located.startsWith("0field:")) return new OFieldIri(located).toString();
		const url = new URL(located, this.model.anchor).href;
		return this.#named?.iriOf(url) ?? url;
	}
	/**
	* The text at a location, fetched once and kept, or fetched again where `afresh` asks, past the browser's HTTP cache,
	* kept in its place; refused, naming it, where the server holds none, and as {@link BrowserStorage.has} is.
	*/
	async get(location, afresh = false) {
		const text = await this.#fetch(location, afresh);
		if (text === void 0) throw new Error(`no model at ${location}`);
		return text;
	}
	/** The text a read has fetched from a location; refused, naming it, where none has, as a tab reads only by waiting. */
	getSync(location) {
		const text = this.#fetched.get(location);
		if (text === void 0) throw new Error(`${location} is read only by waiting, and no read has fetched it yet`);
		return text;
	}
	/** Whether the server holds a text at a location: none where it answers 404 or 410; refused, naming the URL and the status, where it answers any other failure. */
	async has(location) {
		return await this.#fetch(location) !== void 0;
	}
	/** Whether a read has fetched a text at a location; refused, naming it, where none has. */
	hasSync(location) {
		this.getSync(location);
		return true;
	}
	/**
	* The locations below a folder, as its server names them when asked for the folder's URL ending in `/` as
	* `application/json`: a JSON list of addresses. None where it answers 404 or 410; refused, naming the URL, where it
	* answers any other failure or no list of addresses.
	*/
	async list(address) {
		const location = this.location(address);
		const url = location.startsWith("0field:") ? this.#folderOf(location) : location.endsWith("/") ? location : `${location}/`;
		const response = await fetch(url, { headers: { accept: "application/json" } });
		if (response.status === 404 || response.status === 410) return [];
		if (!response.ok) throw new Error(`${url} answered ${response.status}`);
		let named;
		try {
			named = await response.json();
		} catch {
			named = void 0;
		}
		if (!Array.isArray(named) || !named.every((each) => typeof each === "string")) throw new Error(`${url} answered no list of locations`);
		return named.map((each) => this.location(each));
	}
	/** Refused, naming the address: a tab lists only by waiting. */
	listSync(address) {
		throw new Error(`a tab lists only by waiting: ${address}`);
	}
	/** None: a tab realizes no repository. */
	realizes() {
		return false;
	}
	/** Refused: a tab realizes no repository. */
	realized(location) {
		throw new Error(`a tab realizes nothing at ${location}`);
	}
	#folderOf(location) {
		const named = new OFieldIri(location).model;
		const below = new OFieldIri({
			...named,
			subpath: named.subpath === void 0 ? "_" : `${named.subpath.replace(/\/$/, "")}/_`
		}).toString();
		const url = this.#hooks.resolve(below, this.model.anchor);
		if (url === void 0) throw new Error(`no hook resolves ${location}`);
		return url.slice(0, -1);
	}
	async #fetch(location, afresh = false) {
		const kept = afresh ? void 0 : this.#fetched.get(location);
		if (kept !== void 0) return kept;
		const url = location.startsWith("0field:") ? this.#hooks.resolve(location, this.model.anchor) : location;
		if (url === void 0) throw new Error(`no hook resolves ${location}`);
		const response = await fetch(url, afresh ? { cache: "no-cache" } : void 0);
		if (response.status === 404 || response.status === 410) return void 0;
		if (!response.ok) throw new Error(`${url} answered ${response.status}`);
		const text = await response.text();
		this.#fetched.set(location, text);
		return text;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/browser/BrowserKernel.ts
var __rewriteRelativeImportExtension$3 = function(path, preserveJsx) {
	if (typeof path === "string" && /^\.\.?\//.test(path)) return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
		return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
	});
	return path;
};
/**
* Purpose: make loading work in a tab.
*
* Intention: realizes {@link Manu} over the page the 0field was
* loaded into: the script tags of its own file name the programs a tab is
* started with, where each is shown and in which view, its {@link ModuleHookChain} carries
* the {@link BrowserOFieldHook}, and its storage, which a Persistence reads,
* is a {@link BrowserStorage}. It hands out a {@link Program} for each
* tag naming one. Its model names the 0field it loads for.
*/
var BrowserKernel = class BrowserKernel extends TypedSmartObject {
	hooks = new ModuleHookChain();
	#fetched = /* @__PURE__ */ new Map();
	#recorded = /* @__PURE__ */ new WeakMap();
	#named;
	#started;
	/**
	* Adds the {@link BrowserOFieldHook} to its chain, over the base the tags of its file name in `data-ofield`, or else
	* the root of the host its file came from; refused, naming them, where its tags name more than one.
	*/
	async start() {
		const named = new Set(this.#tags().flatMap((tag) => tag.dataset.ofield === void 0 ? [] : [new URL(tag.dataset.ofield, document.baseURI).href]));
		if (named.size > 1) throw new Error(`the script tags of ${this.model.oField} name more than one data-ofield: ${[...named].join(", ")}`);
		this.#named = new BrowserOFieldHook({ base: [...named][0] ?? new URL("/", this.model.oField).href });
		this.hooks.use(this.#named);
	}
	/**
	* A program for each script tag of its file naming one in `data-start`, in the page's order: its address an oField
	* IRI as the hooks resolve it, or a URL read from the page; its words the JSON array of strings in `data-words`, none
	* where it names none, refused, naming it, where it holds anything else; shown where `data-attach` names, in the
	* view whose file `data-view` names, read as its address is; refused, naming it, where either names a file on a data
	* ref.
	*/
	get started() {
		this.#started ??= this.#tags().flatMap((tag) => {
			const { start, words, attach, view } = tag.dataset;
			if (start === void 0) return [];
			return [new Program({
				address: this.hooks.locate(start, this.anchor()),
				words: BrowserKernel.#words(words),
				...attach === void 0 ? {} : { attach },
				...view === void 0 ? {} : { view: this.hooks.locate(view, this.anchor()) }
			})];
		});
		return this.#started;
	}
	/** The URL a place reads from: the page, or a file in the folder a path names from the page, which need not exist. */
	anchor(place) {
		return place === void 0 ? document.baseURI : new URL(`${place.replace(/\/?$/, "/")}.started`, document.baseURI).href;
	}
	storage(place) {
		return new BrowserStorage({ anchor: this.anchor(place) }, this.hooks, this.#fetched, this.#named);
	}
	/**
	* The class a type names, exported by default from its module. A SmartObject class named by a 0field IRI is recorded
	* through its own `loaded`, the first time this kernel loads it and before any program has built it, as loaded from
	* that IRI's namespace and the version its workbench's `workbench.jsonld` names, so its element is named after that
	* release; a `workbench.jsonld` that holds no JSON object, or a version no element name holds, is refused, naming it.
	*/
	async classOf(type, place) {
		const created = (await import(__rewriteRelativeImportExtension$3(this.hooks.moduleOf(type, this.anchor(place))))).default;
		if (TypedSmartObject.isClass(created)) await this.#record(type, created, place);
		return created;
	}
	/** Fills nothing: a tab keeps no store, and reads what its server serves. */
	async fill(_address) {}
	#record(type, created, place) {
		const known = this.#recorded.get(created);
		if (known !== void 0) return known;
		const recording = this.#recording(type, created, place);
		this.#recorded.set(created, recording);
		return recording;
	}
	async #recording(type, created, place) {
		const iri = OFieldIri.of(type);
		if (iri === void 0 || customElements.getName(created) !== null) return;
		const workbench = Workbench.stored(type);
		const storage = this.storage(place);
		if (!await storage.has(workbench)) return;
		const version = BrowserKernel.#version(workbench, await storage.get(workbench));
		if (version !== void 0) created.loaded(created, {
			namespace: iri.model.namespace,
			version
		});
	}
	static #version(address, text) {
		let node;
		try {
			node = JSON.parse(text);
		} catch {
			throw new Error(`${address} holds no JSON`);
		}
		if (typeof node !== "object" || node === null || Array.isArray(node)) throw new Error(`${address} holds no JSON object`);
		const { version } = node;
		if (version === void 0) return void 0;
		if (typeof version !== "string" || !/^\d+\.\d+\.\d+(-[0-9a-z.-]+)?$/.test(version)) throw new Error(`${address} names a version no element name holds: ${JSON.stringify(version)}`);
		return version;
	}
	/**
	* Shows a SmartObject, an element in a tab: as the last child of what a selector or `body` names, or filling the
	* viewport — html and body at the viewport's size without a margin, the SmartObject at theirs, laid out as its own
	* sheet lays it out, as a block where that leaves it inline — through a stylesheet it adopts, leaving the page's own;
	* refused, naming the place, where nothing in the page matches it.
	*/
	attach(smartObject, where) {
		const element = smartObject;
		if (where === "viewport") {
			const sheet = new CSSStyleSheet();
			document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
			document.body.append(element);
			const display = getComputedStyle(element).display === "inline" ? "display: block; " : "";
			sheet.replaceSync(`html, body { width: 100%; height: 100%; margin: 0 } ${CSS.escape(element.localName)} { ${display}width: 100%; height: 100% }`);
			return;
		}
		const target = where === "body" ? document.body : document.querySelector(where);
		if (target === null) throw new Error(`nothing in the page matches the place to attach to: ${where}`);
		target.append(element);
	}
	#tags() {
		return [...document.querySelectorAll("script[src]")].filter((tag) => new URL(tag.src, document.baseURI).href === this.model.oField);
	}
	static #words(written) {
		if (written === void 0) return [];
		const refused = /* @__PURE__ */ new Error(`data-words is a JSON array of strings: ${written}`);
		let words;
		try {
			words = JSON.parse(written);
		} catch {
			throw refused;
		}
		if (!Array.isArray(words) || !words.every((word) => typeof word === "string")) throw refused;
		return words;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/npm/BareSpecifier.ts
/**
* Purpose: tell a package's name from the path inside it in a bare import.
*
* Intention: the npm hook splits the bare imports a stored package makes with
* it, and a package manifest tells a bare import target by it.
*/
var BareSpecifier = class BareSpecifier extends TypedSmartObject {
	/** Neither relative, absolute, a URL nor a package's own `#import`. */
	static is(specifier) {
		return !/^[./#]/.test(specifier) && !specifier.includes(":");
	}
	/**
	* Splits a bare specifier — `name` or `@scope/name`, either with a path inside — into the package's name and the
	* subpath `.` or `./<path>`.
	*/
	constructor(specifier) {
		if (!BareSpecifier.is(specifier)) throw new TypeError(`not a bare specifier: ${specifier}`);
		super(BareSpecifier.#parts(specifier));
	}
	/** The package's name, read-only, as a parsed specifier is a value: a getter without a setter refuses the field's write. */
	get name() {
		return this.model.name;
	}
	/** The path inside the package, read-only as its name is. */
	get subpath() {
		return this.model.subpath;
	}
	static #nameOf(names) {
		return names.slice(0, names[0]?.startsWith("@") ? 2 : 1).join("/");
	}
	static #parts(specifier) {
		const given = specifier.split("/");
		const names = given.length > 1 && given.at(-1) === "" ? given.slice(0, -1) : given;
		const name = BareSpecifier.#nameOf(names);
		const rest = names.slice(name.split("/").length);
		return {
			name,
			subpath: rest.length === 0 ? "." : `./${rest.join("/")}`
		};
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/npm/CommonJsModule.ts
/**
* Purpose: a stored CommonJS module runs once and hands its exports to an ES
* import, the same in every habitat.
*
* Intention: uses a {@link CommonJsHost} — the npm hook — which hands
* its {@link CommonJsModule.source} to the runtime as a {@link ModuleSource}.
*/
var CommonJsModule = class CommonJsModule {
	static #modules = /* @__PURE__ */ new Map();
	/** The URL it was first asked for by. */
	url;
	/** The CommonJS `module` record its source runs with: its exports, its file's path, and whether it ran to the end. */
	module;
	constructor(url, filename) {
		this.url = url;
		this.module = {
			exports: {},
			filename,
			loaded: false
		};
	}
	/**
	* The module at a URL, run the first time it is asked for, as Node runs CommonJS: with its own `module`, `exports`,
	* `__filename`, `__dirname` and a `require` the host resolves — a builtin by the runtime, a stored file by the
	* store, JSON parsed, CommonJS run here once per file.
	*/
	static of(url, host) {
		const file = host.fileOf(url);
		const known = file === void 0 ? void 0 : CommonJsModule.#modules.get(file.path);
		if (known !== void 0) return known;
		const read = host.read(url);
		if (file === void 0 || read === void 0) throw new Error(`no CommonJS module at ${url}`);
		const ran = new CommonJsModule(url, file.path);
		CommonJsModule.#modules.set(file.path, ran);
		ran.#run(read.source, file, host);
		return ran;
	}
	/**
	* The ES module a runtime loads in this one's place: `module.exports` as `default` and as `module.exports`, each own
	* enumerable key of it by name, as Node's own import of CommonJS gives them. An ES module's names are fixed when it
	* is loaded, so they are read from the module as it ran by then.
	*/
	get source() {
		exported().set(this.url, this.module.exports);
		const value = this.module.exports;
		const names = value !== null && (typeof value === "object" || typeof value === "function") ? Object.keys(value).filter((name) => name !== "default") : [];
		return [
			`const exported = globalThis[Symbol.for(${JSON.stringify(EXPORTED)})].get(${JSON.stringify(this.url)})`,
			"export default exported",
			"export { exported as \"module.exports\" }",
			...names.flatMap((name, index) => [`const name${index} = exported[${JSON.stringify(name)}]`, `export { name${index} as ${IDENTIFIER.test(name) ? name : JSON.stringify(name)} }`]),
			""
		].join("\n");
	}
	/**
	* Whether a source runs as CommonJS: it compiles as the body of the function a CommonJS module runs in, as Node
	* decides for a file no `package.json` gives a type — `import` and `export` statements, `import.meta` and a
	* top-level `await` compile only in an ES module, whatever text a string holds.
	*/
	static runs(source) {
		try {
			CommonJsModule.#compiled(source);
			return true;
		} catch {
			return false;
		}
	}
	static #compiled(source) {
		return new Function("exports", "require", "module", "__filename", "__dirname", source);
	}
	#run(source, file, host) {
		const require = (specifier) => {
			const target = host.required(specifier, this.url);
			if ("builtin" in target) return target.builtin;
			const read = host.read(target.url);
			if (read?.format === "json") return JSON.parse(read.source);
			if (read?.format === "commonjs") return CommonJsModule.of(target.url, host).module.exports;
			return host.esm(target.url);
		};
		require.resolve = (specifier) => {
			const target = host.required(specifier, this.url);
			return "builtin" in target ? specifier : host.fileOf(target.url)?.path ?? target.url;
		};
		CommonJsModule.#compiled(`${source}\n//# sourceURL=${this.url}`)(this.module.exports, require, this.module, file.path, file.parent?.path ?? "");
		this.module.loaded = true;
	}
};
const EXPORTED = "metatrom.oField.commonjs";
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
function exported() {
	const global = globalThis;
	return global[Symbol.for(EXPORTED)] ??= /* @__PURE__ */ new Map();
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/json/JsonObject.ts
/**
* Purpose: keep the JSON object a file holds as a SmartObject's model.
*
* Intention: the base of the SmartObjects whose model is a JSON file of the
* store or the repository; reads it through {@link File.readJsonObject}.
*/
var JsonObject = class JsonObject extends TypedSmartObject.Class {
	/** Reads the model from a file — a missing one is empty, anything but a JSON object refused, naming the file — or takes it as given. */
	constructor(source) {
		super(source instanceof Entry ? JsonObject.#read(source) : source);
	}
	static #read(file) {
		if (!file.exists) return {};
		return file.readJsonObject();
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/npm/PackageManifest.ts
/**
* Purpose: say which file of a package its manifest names for an import of
* it.
*
* Intention: a {@link JsonObject} over `package.json`; the npm hook asks it
* for the entry of a subpath under the habitat's conditions, by Node's package
* entry points, and for the target of a `#…` import its own files make, by
* Node's subpath imports, matched the same way. Where a package has no
* exports, the hook searches the package's folder from the `main` named here.
*
* @see https://nodejs.org/api/packages.html#package-entry-points
* @see https://nodejs.org/api/packages.html#subpath-imports
*/
var PackageManifest = class extends JsonObject {
	/**
	* The file it names for a subpath — `.` or `./<path>` — as a path inside the
	* package: by `exports` under the conditions given, else `main` as written,
	* else `index.js`. Undefined where `exports` does not export it.
	*/
	entry(subpath, conditions) {
		const { exports, main } = this.model;
		if (exports === void 0) {
			if (subpath !== ".") return subpath.slice(2);
			return typeof main === "string" ? main.replace(/^\.\//, "") : "index.js";
		}
		return this.#matched(this.#subpaths(exports) ?? { ".": exports }, subpath, conditions);
	}
	/**
	* The target a `#…` import names under the conditions given, as `imports` writes it: a path inside the package,
	* starting with `./`, or a bare specifier, for the importer's own dependencies. Undefined where `imports` maps none.
	*/
	import(specifier, conditions) {
		if (!specifier.startsWith("#") || specifier === "#" || specifier.startsWith("#/")) throw new Error(`not a subpath import: ${specifier}`);
		const { imports } = this.model;
		if (typeof imports !== "object" || imports === null || Array.isArray(imports)) return void 0;
		return this.#matched(imports, specifier, conditions, true);
	}
	#matched(map, subpath, conditions, importing = false) {
		if (Object.hasOwn(map, subpath)) return this.#target(map[subpath], void 0, conditions, importing);
		let best;
		for (const key of Object.keys(map)) {
			const star = key.indexOf("*");
			if (star === -1 || subpath.length < key.length) continue;
			const after = key.slice(star + 1);
			if (!subpath.startsWith(key.slice(0, star)) || !subpath.endsWith(after)) continue;
			if (best !== void 0 && (star < best.before || star === best.before && key.length <= best.key.length)) continue;
			best = {
				key,
				before: star,
				match: subpath.slice(star, subpath.length - after.length)
			};
		}
		return best === void 0 ? void 0 : this.#target(map[best.key], best.match, conditions, importing);
	}
	#subpaths(exports) {
		if (typeof exports !== "object" || exports === null || Array.isArray(exports)) return void 0;
		const keys = Object.keys(exports);
		const dotted = keys.filter((key) => key.startsWith(".")).length;
		if (dotted === 0) return void 0;
		if (dotted !== keys.length) throw new Error(`exports mixes subpaths and conditions: ${keys.join(", ")}`);
		return exports;
	}
	#target(value, match, conditions, importing = false) {
		if (value === null) return void 0;
		if (typeof value === "string") {
			const target = match === void 0 ? value : value.replaceAll("*", match);
			if (value.startsWith("./")) return importing ? target : target.slice(2);
			if (importing && BareSpecifier.is(value)) return target;
			throw new Error(`an ${importing ? "import" : "export"} target starts with ./: ${value}`);
		}
		if (Array.isArray(value)) {
			for (const fallback of value) {
				const path = this.#target(fallback, match, conditions, importing);
				if (path !== void 0) return path;
			}
			return;
		}
		if (typeof value !== "object") throw new Error(`not an export target: ${JSON.stringify(value)}`);
		for (const [condition, next] of Object.entries(value)) {
			if (!conditions.includes(condition)) continue;
			const path = this.#target(next, match, conditions, importing);
			if (path !== void 0) return path;
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/seedbank/Tags.ts
/**
* Purpose: say which releases of a workbench a store holds, each by its tag,
* and where its tree stands.
*
* Intention: reads the trees Core's installer keeps in a store
* through a {@link Folder}, each by the version its {@link Workbench} names —
* written by Descriptor's Generator, so a tree says its own version;
* {@link Releases} chooses the latest. The oField hook uses it to find the
* tree a tag or no ref names, and each realization of `Stores` to find the
* workbenches they hold a release of.
*/
var Tags = class extends TypedSmartObject {
	/**
	* Reads the tags of a workbench, `<namespace>/<Name>`, from its trees in a store, `0field/<namespace>/<Name>/<sha>/`: none
	* where the store holds no tree of it; refused, naming the tree and saying to rebuild the store, where a tree's
	* `workbench.jsonld` names no stable version `X.Y.Z` — a store an older installer built. A folder whose name starts with a
	* dot is the installer's, still being written, and is no tree.
	*/
	constructor(store, id) {
		const read = {};
		for (const tree of store.folder(`0field/${id}`).entries) {
			if (!isFolder(tree) || tree.name.startsWith(".")) continue;
			const version = Workbench.at(tree).version;
			if (version === void 0 || version.startsWith("v") || new Releases([version]).latest !== version) throw new Error(`${tree.path}/workbench.jsonld names no stable version: rebuild the store`);
			read[`v${version}`] = tree.name;
		}
		super(read);
	}
	/** The tag of its highest stable release; none where the store holds no tree of it. */
	get latest() {
		return new Releases(Object.keys(this.model)).latest;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeStores.ts
/**
* Purpose: find the stores of the seedbank of the host this process runs
* on, in the order they are read, and the workbenches they hold.
*
* Intention: realizes {@link Stores} over Node's API — `process.env`,
* `os.homedir()`, `fs.statSync`, {@link ReadOnlyNodeFolder.native} — which Node, Deno and
* Bun all implement; {@link NodeStores.of} reads the host into its
* {@link StoresModel}, and every store it hands out is a
* {@link ReadOnlyNodeFolder}. It uses each workbench's {@link Tags}.
*/
var NodeStores = class NodeStores extends TypedSmartObject {
	/** The stores of this host, found from its platform, its home folder and `env`. */
	static of(env = process.env) {
		const { homedir } = process.getBuiltinModule("node:os");
		return new NodeStores({
			platform: process.platform,
			...env.OFIELD_HOME ? { oFieldHome: ReadOnlyNodeFolder.native(env.OFIELD_HOME).path } : {},
			home: ReadOnlyNodeFolder.native(homedir()).path,
			...env.ProgramData ? { programData: ReadOnlyNodeFolder.native(env.ProgramData).path } : {}
		});
	}
	get all() {
		return (this.model.oFieldHome === void 0 ? [this.shared, this.own] : [this.own]).filter((store) => store?.exists === true);
	}
	get own() {
		if (this.model.oFieldHome === void 0) return this.folderAt(this.model.home).folder(".0field");
		const standing = this.standing(this.model.oFieldHome);
		if (standing === null) throw new Error(`OFIELD_HOME is no folder: ${this.model.oFieldHome}`);
		return this.folderAt(standing ?? this.model.oFieldHome);
	}
	get shared() {
		if (this.model.platform === "darwin") return this.folderAt("/Users/Shared/.0field");
		if (this.model.platform === "win32") return this.model.programData === void 0 ? void 0 : this.folderAt(this.model.programData).folder("0field");
		return this.folderAt("/var/lib/0field");
	}
	get workbenches() {
		const folders = (folder) => folder.entries.filter(isFolder);
		const named = this.all.flatMap((store) => folders(store.folder("0field")).flatMap((namespace) => folders(namespace).map((workbench) => `${namespace.name}/${workbench.name}`).filter((id) => new Tags(store, id).latest !== void 0)));
		return [...new Set(named)].sort();
	}
	/**
	* What stands at an absolute POSIX path, every link followed: a folder, as the path where it is one and as its real
	* path where the path is a link to it; `undefined` where nothing does; `null` where something that is no folder does.
	*/
	standing(path) {
		const { lstatSync, realpathSync, statSync } = process.getBuiltinModule("node:fs");
		const stat = statSync(path, { throwIfNoEntry: false });
		if (stat === void 0) return void 0;
		if (!stat.isDirectory()) return null;
		return lstatSync(path).isDirectory() ? path : ReadOnlyNodeFolder.native(realpathSync(path)).path;
	}
	/** The {@link Folder} at an absolute POSIX path, a {@link ReadOnlyNodeFolder}. */
	folderAt(path) {
		return new ReadOnlyNodeFolder(path);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeNpmHook.ts
/**
* Purpose: load an npm package from the store on this host's disk, without
* `node_modules`.
*
* Intention: realizes {@link ModuleHook} for `0field://npm/…` and for the bare
* and `#…` imports a stored package makes, over Node's API —
* {@link NodeStores}, {@link ReadOnlyNodeFolder}, `node:path`, `node:module` —
* which Node, Deno and Bun all implement. It reads a package through its
* {@link PackageManifest} and the dependencies the `uses` of its descriptor,
* `<version>.descriptor.jsonld` beside its version, names,
* a specifier as an {@link OFieldIri} or a {@link BareSpecifier}, a version
* through {@link Releases}, and hands a stored CommonJS module on through a
* {@link CommonJsModule}.
*/
var NodeNpmHook = class NodeNpmHook extends TypedSmartObject {
	/** A file inside a stored package below a store: `/npm/<name>/<version>/package/…`, naming the package's name and version. */
	static stored = /\/npm\/((?:@[^/]+\/)?[^/]+)\/([^/]+)\/package\/./;
	name = "npm";
	schemes = ["0field"];
	/**
	* The stored file an import names: `0field://npm/…` by its version — the latest release without one, the highest
	* within a range — a bare import by the exact version its package's descriptor names in `uses`, or its own version
	* where it names the importing package itself, and a `#…` import by the `imports` of the `package.json` governing
	* the importing file; the {@link PackageManifest} picks the file, but for the entry of a package without exports,
	* which is found as Node finds its `main` within the package: a candidate outside it is passed over, where Node would
	* load it. A builtin it passes on.
	*/
	resolve(specifier, parentURL) {
		return this.#resolved(specifier, parentURL, "import");
	}
	#resolved(specifier, parentURL, kind) {
		if (specifier.startsWith("0field:")) {
			const { source, namespace, name, ref, subpath } = new OFieldIri(specifier).model;
			if (namespace !== "npm") return void 0;
			if (source !== void 0) throw new Error(`oField sources are not read yet: ${source}`);
			return this.#entry(name, ref, subpath === void 0 ? "." : `./${subpath}`, kind);
		}
		if (parentURL !== void 0 && specifier.startsWith("#")) return this.#imported(specifier, parentURL, kind);
		if (parentURL === void 0 || !BareSpecifier.is(specifier) || this.#isBuiltin(specifier)) return void 0;
		const importer = this.#packageOf(this.fileOf(parentURL));
		if (importer === void 0) return void 0;
		const { name, subpath } = new BareSpecifier(specifier);
		if (name === importer.name) {
			if (new PackageManifest(importer.folder.folder("package").file("package.json")).model.exports === void 0) throw new Error(`npm/${name}@${importer.version} has no exports to import itself by`);
			return this.#entry(name, importer.version, subpath, kind);
		}
		const descriptor = importer.folder.parent?.file(`${importer.version}.descriptor.jsonld`);
		const version = NodeNpmHook.#used(descriptor).get(name);
		if (version === void 0) throw new Error(`no ${name} in the uses of ${descriptor.path}, imported by ${parentURL}`);
		return this.#entry(name, version, subpath, kind);
	}
	/**
	* A stored file's source and its format — never guessed by the runtime's own loader, which takes a `.js` file for
	* ESM or CommonJS inconsistently across habitats. `.mjs` is always `module`, `.cjs` always `commonjs`, `.json`
	* always `json`; a `.js` file follows the nearest `package.json` above it within its package — a package bundled
	* inside another governs its own files, as Node reads it — or, where that names no `type`, whether it compiles as
	* CommonJS, as Node's own newer detection does for a file no `package.json` governs.
	*
	* A stored CommonJS module is handed on as the ES module a {@link CommonJsModule} stands in with, the same in every
	* habitat, its `require`s resolved here as Node's are: by the `require` condition, a relative one by Node's file
	* rules. A stored ES module's `import.meta.resolve(…)` is answered here too, as its import would be: the call is
	* rewritten in its source, as Deno and Bun answer it themselves, past every hook.
	*/
	load(url) {
		const read = this.#read(url);
		if (read?.format === "module" && RESOLVE.test(read.source)) return {
			source: this.#resolving(read.source),
			format: "module"
		};
		if (read?.format !== "commonjs") return read;
		return {
			source: CommonJsModule.of(url, this.#host).source,
			format: "module"
		};
	}
	#resolving(source) {
		const global = globalThis;
		global[Symbol.for(RESOLVER)] = this.#resolver;
		return source.replace(new RegExp(RESOLVE.source, "g"), `globalThis[Symbol.for(${JSON.stringify(RESOLVER)})](import.meta.url, `);
	}
	#resolver = (parentURL, specifier) => {
		const resolved = this.resolve(specifier, parentURL);
		if (resolved !== void 0) return resolved;
		if (specifier.startsWith("0field:")) return specifier;
		if (/^\.{0,2}\//.test(specifier) || OFieldIri.isAbsolute(specifier)) return new URL(specifier, parentURL).href;
		if (this.#isBuiltin(specifier)) return specifier.startsWith("node:") ? specifier : `node:${specifier}`;
		throw new Error(`no ${specifier} to resolve from ${parentURL}`);
	};
	#host = {
		read: (url) => this.#read(url),
		fileOf: (url) => this.fileOf(url),
		required: (specifier, parentURL) => this.#required(specifier, parentURL),
		esm: (url) => this.#esm(url)
	};
	#read(url) {
		const file = this.fileOf(url);
		const importer = this.#packageOf(file);
		if (file === void 0 || importer === void 0 || !file.exists || file.path.endsWith(".node")) return void 0;
		const source = file.readText();
		if (file.path.endsWith(".json")) return {
			source,
			format: "json"
		};
		if (file.path.endsWith(".mjs")) return {
			source,
			format: "module"
		};
		if (file.path.endsWith(".cjs")) return {
			source,
			format: "commonjs"
		};
		const type = NodeNpmHook.#governing(file, importer.folder.folder("package"))?.readJsonObject().type;
		return {
			source,
			format: type === "commonjs" ? "commonjs" : type === "module" || NodeNpmHook.looksLikeModule(source) ? "module" : "commonjs"
		};
	}
	static #governing(file, root) {
		for (let folder = file.parent; folder !== void 0 && folder.path.startsWith(root.path); folder = folder.parent) {
			if (folder.file("package.json").exists) return folder.file("package.json");
			if (folder.path === root.path) break;
		}
	}
	static looksLikeModule(source) {
		return !CommonJsModule.runs(source);
	}
	#paths = process.getBuiltinModule("node:path");
	#modules = process.getBuiltinModule("node:module");
	/** The stores in the order they are read, asked at each import. */
	#stores() {
		return NodeStores.of().all;
	}
	/**
	* The file a `file:` URL names. A runtime gives a file it reached by a relative import under its real path, so
	* inside a store reached through a link the store's own path is given back.
	* Law: `fileOf(url(file))` is `file`.
	*/
	fileOf(url) {
		if (!url.startsWith("file:")) return void 0;
		const path = this.#given(ReadOnlyNodeFolder.fromUrl(url).path);
		return ReadOnlyNodeFolder.native(this.#paths.dirname(path)).file(this.#paths.basename(path));
	}
	/** The URL the runtime loads a file by. */
	url(file) {
		return ReadOnlyNodeFolder.urlOf(file);
	}
	/** Whether a bare specifier names a module of the runtime's own, such as `fs`. */
	#isBuiltin(specifier) {
		return this.#modules.isBuiltin(specifier);
	}
	/** A module of the runtime's own, as a `require` of it hands it. */
	#builtin(specifier) {
		return process.getBuiltinModule(specifier);
	}
	/** What a stored CommonJS module's `require` of an ES module hands back. */
	#esm(url) {
		return this.#modules.createRequire(url)(ReadOnlyNodeFolder.fromUrl(url).path);
	}
	#conditions(kind) {
		return [
			kind,
			...this.model.conditions,
			"default"
		];
	}
	#entry(name, ref, subpath, kind) {
		const homes = this.#stores().map((store) => store.folder(`npm/${name}`));
		const version = new Releases(homes.flatMap((home) => home.entries.map((version) => version.name))).named(ref);
		const trees = version === void 0 ? [] : homes.map((home) => home.folder(`${version}/package`));
		const tree = trees.find((folder) => folder.exists);
		if (tree === void 0) {
			const looked = (trees.length === 0 ? homes : trees).map((folder) => folder.path);
			throw new Error(`no ${ref ?? "latest"} of npm/${name}, looked in: ${looked.join(", ") || "no store"}`);
		}
		const manifest = new PackageManifest(tree.file("package.json"));
		if (kind === "import" && subpath === "." && manifest.model.exports === void 0) return this.#main(tree, manifest.model.main, `npm/${name}@${version}`);
		const path = manifest.entry(subpath, this.#conditions(kind));
		if (path === void 0) throw new Error(`npm/${name}@${version} exports no ${subpath}`);
		if (kind === "require" && manifest.model.exports === void 0) return this.#relative(`./${path}`, this.url(tree.file("package.json")));
		const file = tree.file(path);
		if (!file.exists) throw new Error(`no ${file.path} for npm/${name}@${version}`);
		return this.url(file);
	}
	#main(tree, main, named) {
		const near = typeof main === "string" ? [
			"",
			".js",
			".json",
			".node",
			"/index.js",
			"/index.json",
			"/index.node"
		].map((ending) => `${main}${ending}`) : [];
		const tried = [];
		for (const path of [
			...near,
			"index.js",
			"index.json",
			"index.node"
		]) {
			const inside = this.#paths.posix.normalize(`./${path}`);
			if (inside === "." || inside.endsWith("/")) continue;
			tried.push(path);
			if (inside === ".." || inside.startsWith("../") || inside.includes("\\")) continue;
			const file = tree.file(inside);
			if (file.exists) return this.url(file);
		}
		throw new Error(`no main of ${named}, tried: ${tried.join(", ")}`);
	}
	#imported(specifier, parentURL, kind) {
		const file = this.fileOf(parentURL);
		const importer = this.#packageOf(file);
		if (file === void 0 || importer === void 0) return void 0;
		const manifest = NodeNpmHook.#governing(file, importer.folder.folder("package"));
		if (manifest === void 0) throw new Error(`no package.json above ${file.path} maps ${specifier}`);
		const target = new PackageManifest(manifest).import(specifier, this.#conditions(kind));
		if (target === void 0) throw new Error(`${manifest.path} imports no ${specifier}`);
		if (!target.startsWith("./")) return this.#resolved(target, parentURL, kind);
		const imported = manifest.parent.file(target.slice(2));
		if (!imported.exists) throw new Error(`no ${imported.path} for ${specifier} of npm/${importer.name}@${importer.version}`);
		return this.url(imported);
	}
	#required(specifier, parentURL) {
		if (specifier.startsWith("node:") || BareSpecifier.is(specifier) && this.#isBuiltin(specifier)) return { builtin: this.#builtin(specifier) };
		if (/^(\.{1,2}(\/|$)|\/)/.test(specifier)) return { url: this.#relative(specifier, parentURL) };
		const url = this.#resolved(specifier, parentURL, "require");
		if (url === void 0) throw new Error(`no ${specifier}, required by ${parentURL}`);
		return { url };
	}
	#relative(specifier, parentURL) {
		const base = new URL(specifier, parentURL).href.replace(/\/$/, "");
		for (const ending of [
			"",
			".js",
			".json",
			".cjs",
			"/index.js",
			"/index.json"
		]) {
			const file = this.fileOf(`${base}${ending}`);
			if (file?.exists) return this.url(file);
			if (ending === ".cjs") {
				const manifest = this.fileOf(`${base}/package.json`);
				const main = manifest?.exists ? new PackageManifest(manifest).model.main : void 0;
				if (typeof main === "string") for (const tried of [
					"",
					".js",
					"/index.js"
				]) {
					const entry = this.fileOf(`${new URL(main, `${base}/`).href.replace(/\/$/, "")}${tried}`);
					if (entry?.exists) return this.url(entry);
				}
			}
		}
		throw new Error(`no file for ${specifier}, required by ${parentURL}`);
	}
	static #used(descriptor) {
		const used = /* @__PURE__ */ new Map();
		if (!descriptor.exists) return used;
		const uses = descriptor.readJsonObject().uses;
		if (uses === void 0) return used;
		if (!Array.isArray(uses)) throw new Error(`uses is no list in ${descriptor.path}`);
		for (const id of uses) {
			const iri = typeof id === "string" ? OFieldIri.of(id)?.model : void 0;
			if (iri?.namespace !== "npm" || iri.ref === void 0) throw new Error(`no npm package at a version in the uses of ${descriptor.path}: ${JSON.stringify(id)}`);
			used.set(iri.name, iri.ref);
		}
		return used;
	}
	#packageOf(file) {
		if (file === void 0) return void 0;
		for (const store of this.#stores()) {
			if (!file.path.startsWith(`${store.path}/`)) continue;
			const match = NodeNpmHook.stored.exec(file.path.slice(store.path.length));
			if (match?.index === 0) return {
				folder: store.folder(`npm/${match[1]}/${match[2]}`),
				name: match[1],
				version: match[2]
			};
		}
	}
	#given(path) {
		if (!NodeNpmHook.stored.test(path)) return path;
		for (const store of this.#stores()) {
			const real = new ReadOnlyNodeFolder(store.path).real.path;
			if (real !== store.path && path.startsWith(`${real}/`)) return `${store.path}${path.slice(real.length)}`;
		}
		return path;
	}
};
const RESOLVE = /\bimport\.meta\.resolve\s*\(/;
const RESOLVER = "metatrom.oField.resolve";
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/descriptor/Descriptor.ts
/**
* Purpose: say which methods a SmartObject's class declares, what it
* relates to and which module it is, as the descriptor beside it names
* them.
*
* Intention: reads a `<Class>.descriptor.jsonld`, which Descriptor's
* Generator writes beside the class.
*/
var Descriptor = class Descriptor extends TypedSmartObject {
	/**
	* Reads a descriptor's text, `at` naming where it was read, as a stored text is read, a leading byte order mark
	* dropped: of its members each method's name, `static`, `system` and communication pattern; its `module`, where it
	* names one; its `extends` linked by `@id` as its base — a base named by name alone is the running 0field's own, and
	* none is read —; and each of its `uses`. Refused, naming
	* `at`, where the text is no JSON object, its members no list, a member no object or of a kind other than `method` or
	* `property`, and where a method's name is no text, its `static` or `system` anything but `true` where given, or its
	* communication pattern absent — as a Descriptor before 0.32 wrote it — or none of the four; where its `module` is no
	* text, its `uses` no list of texts, its `extends` no object, or its `extends.expression` neither a name nor an object
	* naming an `@id`.
	*/
	static read(text, at) {
		const refused = (why) => /* @__PURE__ */ new Error(`${at} is refused: ${why}`);
		const json = Descriptor.#json(text, at);
		const { members = [] } = json;
		if (!Array.isArray(members)) throw refused("its members is no list");
		const methods = [];
		for (const [index, member] of members.entries()) {
			const here = `its members[${index}]`;
			const entry = object(member, `${at} is refused: ${here} is no object`);
			if (entry.kind === "property") continue;
			if (entry.kind !== "method") throw refused(`${here}.kind is no method or property: ${JSON.stringify(entry.kind)}`);
			const { name, static: isStatic, system, communicationPattern } = entry;
			if (typeof name !== "string") throw refused(`${here}.name is no text: ${JSON.stringify(name)}`);
			for (const [flag, value] of [["static", isStatic], ["system", system]]) if (value !== void 0 && value !== true) throw refused(`${here}.${flag}, of ${name}, is not true: ${JSON.stringify(value)}`);
			if (communicationPattern === void 0) throw refused(`${here}, ${name}, names no communicationPattern, which Descriptor writes from 0.32 on: regenerate it`);
			if (!isPattern(communicationPattern)) throw refused(`${here}.communicationPattern, of ${name}, is none of ${PATTERNS.join(", ")}: ${JSON.stringify(communicationPattern)}`);
			methods.push({
				name,
				...isStatic ? { static: true } : {},
				...system ? { system: true } : {},
				communicationPattern
			});
		}
		const module = Descriptor.#module(json, at);
		const { extends: base, uses = [] } = json;
		if (!Array.isArray(uses) || !uses.every((each) => typeof each === "string")) throw refused("its uses is no list of texts");
		const expression = base === void 0 ? void 0 : object(base, `${at} is refused: its extends is no object`).expression;
		let linked;
		if (typeof expression === "object" && expression !== null) {
			const id = object(expression, `${at} is refused: its extends.expression is no object`)["@id"];
			if (typeof id !== "string") throw refused(`its extends.expression names no @id: ${JSON.stringify(expression)}`);
			linked = id;
		} else if (expression !== void 0 && typeof expression !== "string") throw refused(`its extends.expression is neither a name nor a link: ${JSON.stringify(expression)}`);
		return new Descriptor({
			members: methods,
			...linked === void 0 ? {} : { base: linked },
			uses,
			...module === void 0 ? {} : { module }
		});
	}
	/**
	* The `module` a descriptor's text names, where it names one, read as {@link Descriptor.read} reads it and nothing
	* else of the text; refused, naming `at`, where the text is no JSON object or its `module` is no text.
	*/
	static moduleOf(text, at) {
		return Descriptor.#module(Descriptor.#json(text, at), at);
	}
	static #json(text, at) {
		return object(parsed(() => unmarked(text), `${at} is refused: it is no JSON`), `${at} is refused: it is no JSON object`);
	}
	static #module(json, at) {
		const { module } = json;
		if (module !== void 0 && typeof module !== "string") throw new Error(`${at} is refused: its module is no text: ${JSON.stringify(module)}`);
		return module;
	}
};
const PATTERNS = [
	"sync one-way",
	"sync two-way",
	"async one-way",
	"async two-way"
];
function isPattern(value) {
	return PATTERNS.includes(value);
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/Carrier.ts
/**
* Purpose: let each class a build inlines from another tree reach the copy
* that build registers, whether its module is evaluated before that copy
* is registered or after.
*
* Intention: one per built bundle, made by the module the build puts
* before every class it inlines ({@link BuiltWorkbench.carrier}) and handed
* to {@link BuiltWorkbench.use} with the registration; binds each class
* through {@link BuiltWorkbench.bind}.
*/
var Carrier = class extends TypedSmartObject {
	#early = /* @__PURE__ */ new Map();
	#conflicting = [];
	#copy;
	/**
	* Binds the class an inlined module evaluated, by the origin IRI it has in the tree it comes from: kept until the
	* copy is attached, bound to that copy from then on. The same class again changes nothing; another class for an IRI
	* bound already is kept until then too, for the copy to refuse. Raises nothing into the module evaluating it; a
	* binding the copy refuses is told as {@link BuiltWorkbench.bind} tells it.
	*/
	bind(iri, type) {
		if (this.#copy !== void 0) return this.#copy.bind(iri, type);
		if (!this.#early.has(iri)) this.#early.set(iri, type);
		else if (this.#early.get(iri) !== type) this.#conflicting.push([iri, type]);
	}
	/**
	* Attaches the copy {@link BuiltWorkbench.use} registered with this carrier, binding to it each class bound before,
	* then each other class bound to an IRI bound already, which it refuses. The same copy again changes nothing; refused,
	* naming both, for another copy once one is attached, so a carrier's classes bind to one copy alone.
	*/
	attach(copy) {
		if (this.#copy === copy) return;
		if (this.#copy !== void 0) throw new Error(`a carrier bound to the copy of ${this.#copy.model["@id"]} binds no other copy, of ${copy.model["@id"]} neither`);
		this.#copy = copy;
		for (const [iri, type] of this.#early) copy.bind(iri, type);
		for (const [iri, type] of this.#conflicting) copy.bind(iri, type);
		this.#early.clear();
		this.#conflicting.length = 0;
	}
	/** The copy it is attached to; none before {@link BuiltWorkbench.use} attaches one. */
	get copy() {
		return this.#copy;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/BuiltWorkbench.ts
var __rewriteRelativeImportExtension$2 = function(path, preserveJsx) {
	if (typeof path === "string" && /^\.\.?\//.test(path)) return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
		return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
	});
	return path;
};
/**
* Purpose: let a SmartObject run with its seedbank empty, from the
* workbench its build carries.
*
* Intention: one is the {@link Workbench} a built SmartObject carries —
* its `workbench.jsonld` as text, the classes it lists and its data files —
* registered by the build as it loads, for the realm. In Node, Deno and
* Bun the kernel asks it for a type's class and fills none of it, and the
* storage reads, finds and lists its texts there, before any store. The
* 0field's own build registers through `registerOwnBuild`, marking itself
* as running, and the kernel asks it whether the 0field it runs for is
* built. Once started, that kernel describes each copy a build registers,
* and `OField` awaits those registered before its programs begin, and
* each a beside form announced before then. A class
* a build inlines from another tree is bound to its copy as its module
* evaluates, through the {@link Carrier} the build hands it.
*/
var BuiltWorkbench = class BuiltWorkbench extends TypedSmartObject {
	static #registered = /* @__PURE__ */ new Map();
	static #running = /* @__PURE__ */ new Map();
	static #copies = [];
	static #describe;
	static #tell;
	static #announced = /* @__PURE__ */ new Map();
	#carried = {
		files: /* @__PURE__ */ new Map(),
		classes: /* @__PURE__ */ new Map()
	};
	#description = BuiltWorkbench.#handled();
	#begun = false;
	#settled = false;
	#late = false;
	#release;
	#inlined = /* @__PURE__ */ new Map();
	#bindings = /* @__PURE__ */ new Map();
	#unbound = /* @__PURE__ */ new Set();
	#check = BuiltWorkbench.#handled();
	#checked = false;
	#refused = false;
	#untold;
	#signature = "";
	/**
	* Announces that the module at `from`, a beside form, registers its build through {@link BuiltWorkbench.use} once
	* it has evaluated, so programs begin only once it has — the build's first statement, before any module it bundles
	* evaluates and awaits at its top level. Nothing once programs have begun, or for a URL announced already. Where the
	* module's evaluation fails before it registers, the programs begin no more, and its error is the refusal said.
	*/
	static announce(from) {
		if (BuiltWorkbench.#tell !== void 0 || BuiltWorkbench.#announced.has(from)) return;
		const announced = BuiltWorkbench.#handled();
		BuiltWorkbench.#announced.set(from, announced);
		import(__rewriteRelativeImportExtension$2(from)).then(void 0, (error) => announced.reject(error));
	}
	/**
	* Registers the workbench a built SmartObject carries, called by the build as it loads: its `workbench.jsonld` as
	* text, the class of each descriptor that lists in `classes` — `X.descriptor.jsonld`'s by `X`, the path its type names
	* within the workbench — and each data file by its path. In Node, Deno and Bun what it carries is then read from here
	* before any store, and counted as held when the kernel fills the stores. Each text is kept as a stored one is read, a
	* leading byte order mark dropped, and the one registered holds in its model the `@id` and the version its text
	* names. Refused, naming it, where the text names no workbench by a 0field IRI of its own
	* or lists its classes as anything but descriptor paths, where a class it lists is not carried, where a file's path is
	* no plain path within the workbench — `./`, `..`, `\`, a leading or a doubled `/` — or is its `workbench.jsonld`,
	* and where another text of that workbench, or other inlined classes or bindings, are registered already; the same texts again leave the first registration
	* as it is, its classes the ones answered — other class objects with those texts, a second copy of the same build,
	* are registered as a copy of their own, which {@link BuiltWorkbench.carrying} answers and its kernel describes
	* apart, while {@link BuiltWorkbench.of} answers the first. It describes nothing and waits on nothing: a listed
	* descriptor the build lacks is registered all the same, refused only by the copy's {@link BuiltWorkbench.ready}. Where it names the URL a 0field runs from, `running`, the registration is
	* that 0field's own, which {@link BuiltWorkbench.ofRunning} answers by that URL; refused, naming it, where that URL
	* marks another registration already, or where the same texts are registered already with other classes than it
	* carries, so the mark would answer classes other than the running 0field's. That build alone names `release`, the
	* release a release run built it as, which only then lets a range answer it ({@link BuiltWorkbench.answers}); refused,
	* naming it, from any other build and at any other version than its workbench.jsonld names.
	*
	* A beside form hands, beside these, each class it inlines from another tree in `inlined`, by its origin IRI: its
	* descriptor's text and how its relations are bound; in `bindings`, how the relations of each descriptor it carries
	* are bound; and its `carrier`, which is attached to the copy registered, so each inlined class binds to that copy
	* ({@link BuiltWorkbench.bind}), its module evaluated before this call or after. A relation is bound to the origin
	* IRI of a class it inlines, or to null where the build shows it dropped. Refused, naming it, where an inlined class is
	* named by no 0field IRI of a class, its descriptor is no text or its bindings no object, where `bindings` names a
	* descriptor the build does not carry, where a relation is bound to a class the build does not inline, where
	* the 0field's own build, naming `running`, hands any of them, and where the carrier is bound to another copy already.
	* `from` settles the announcement of the beside form at that URL ({@link BuiltWorkbench.announce}), as registered or
	* with the refusal this call throws.
	*/
	static use(carried) {
		const announced = carried.from === void 0 ? void 0 : BuiltWorkbench.#announced.get(carried.from);
		try {
			BuiltWorkbench.#use(carried);
		} catch (error) {
			announced?.reject(error);
			throw error;
		}
		announced?.resolve();
	}
	static #use({ workbench: given, classes, files = {}, running, release, inlined = {}, bindings = {}, carrier }) {
		const workbench = unmarked(given);
		const model = object(parsed(() => workbench, "a built workbench.jsonld is JSON"), `a built workbench.jsonld is a JSON object: ${workbench}`);
		const { "@id": id, classes: listed } = model;
		const iri = OFieldIri.ofWorkbench(id);
		if (iri === void 0) throw new Error(`a built workbench.jsonld names its workbench by an @id, 0field://<namespace>/<Name>: ${String(id)}`);
		for (const descriptor of Workbench.descriptorPaths(listed, `${id} lists its classes as descriptor paths`)) {
			const path = descriptor.replace(/\.descriptor\.jsonld$/, "");
			if (!Object.hasOwn(classes, path) || typeof classes[path] !== "function") throw new Error(`${id} lists the class ${path}, which its build does not carry`);
		}
		for (const path of Object.keys(files)) {
			if (path === "workbench.jsonld") throw new Error(`${id} carries its workbench.jsonld as its workbench, not among its files`);
			if (path.includes("\\") || path.split("/").some((segment) => segment === "" || segment === "." || segment === "..")) throw new Error(`${id} carries a file at ${path}, no plain path within it`);
		}
		const carried = new Map([...Object.entries(files).map(([path, text]) => [path, unmarked(text)]), ["workbench.jsonld", workbench]]);
		const { version } = model;
		if (release !== void 0 && (running === void 0 || release !== version)) throw new Error(`${id} names the release ${JSON.stringify(release)}, which only the own build of a running 0field names, at the version its workbench.jsonld names: ${JSON.stringify(version)}`);
		if (running !== void 0 && (carrier !== void 0 || Object.keys(inlined).length > 0 || Object.keys(bindings).length > 0)) throw new Error(`${id} is the own build of the 0field running from ${running}, which inlines no class of another tree`);
		const bound = BuiltWorkbench.#bound(id, carried, inlined, bindings);
		const attached = carrier?.copy;
		const refusedCarrier = () => /* @__PURE__ */ new Error(`${id} is registered with a carrier bound to another copy already, of ${attached.model["@id"]}`);
		const key = `${iri.model.namespace}/${iri.model.name}`;
		const registered = BuiltWorkbench.#registered.get(key);
		if (registered !== void 0) {
			const held = registered.files;
			if (held.size !== carried.size || ![...carried].every(([path, text]) => held.get(path) === text)) throw new Error(`${id} is registered already by another build, which carries other texts`);
			if (registered.#signature !== bound.signature) throw new Error(`${id} is registered already by another build, which inlines other classes or binds their relations otherwise`);
			const entries = Object.entries(classes);
			if (running === void 0) {
				const same = (copy) => copy.model["@id"] === registered.model["@id"] && copy.classes.size === entries.length && entries.every(([path, type]) => copy.classes.get(path) === type);
				const known = BuiltWorkbench.#copies.find(same);
				if (known !== void 0) {
					if (attached !== void 0 && attached !== known) throw refusedCarrier();
					return carrier?.attach(known);
				}
				if (attached !== void 0) throw refusedCarrier();
				const copy = new BuiltWorkbench({ ...registered.model });
				copy.#carried = {
					files: carried,
					classes: new Map(entries)
				};
				copy.#carry(bound);
				BuiltWorkbench.#add(copy);
				return carrier?.attach(copy);
			}
			if (entries.length !== registered.classes.size || !entries.every(([path, carriedClass]) => registered.classes.get(path) === carriedClass)) throw new Error(`${id} is registered already with other classes than the 0field running from ${running} carries`);
			BuiltWorkbench.#mark(running, registered, release);
			return;
		}
		if (attached !== void 0) throw refusedCarrier();
		const built = new BuiltWorkbench({
			"@id": iri.toString(),
			...typeof version === "string" ? { version } : {}
		});
		built.#carried = {
			files: carried,
			classes: new Map(Object.entries(classes))
		};
		built.#carry(bound);
		if (running !== void 0) BuiltWorkbench.#mark(running, built, release);
		BuiltWorkbench.#registered.set(key, built);
		BuiltWorkbench.#add(built);
		carrier?.attach(built);
	}
	/**
	* A carrier for the classes one built bundle inlines from other trees, made by the module its build puts before every
	* one of them, and handed to {@link BuiltWorkbench.use} with that bundle's registration.
	*/
	static carrier() {
		return new Carrier();
	}
	static #bound(id, carried, inlined, bindings) {
		const relations = (named, given) => {
			const each = object(given, `${id} binds the relations of ${named} as no JSON object`);
			for (const [relation, target] of Object.entries(each)) if (target !== null && (typeof target !== "string" || !Object.hasOwn(inlined, target))) throw new Error(`${id} binds ${relation}, named by ${named}, to ${String(target)}, a class its build does not inline`);
			return each;
		};
		const classes = /* @__PURE__ */ new Map();
		for (const [iri, { descriptor, bindings: own = {} }] of Object.entries(object(inlined, `${id} inlines its classes as no JSON object`))) {
			if (OFieldIri.of(iri)?.model.subpath === void 0) throw new Error(`${id} inlines ${iri}, which names no class by a 0field IRI`);
			if (typeof descriptor !== "string") throw new Error(`${id} inlines ${iri} with a descriptor that is no text`);
			classes.set(iri, {
				text: unmarked(descriptor),
				relations: relations(iri, own)
			});
		}
		const own = /* @__PURE__ */ new Map();
		for (const [path, given] of Object.entries(object(bindings, `${id} binds its relations as no JSON object`))) {
			if (path === "workbench.jsonld" || !carried.has(path)) throw new Error(`${id} binds the relations of ${path}, a descriptor its build does not carry`);
			own.set(path, relations(path, given));
		}
		const sorted = (relations) => Object.keys(relations).sort().map((relation) => [relation, relations[relation]]);
		const ordered = (entries) => entries.sort(([one], [other]) => one < other ? -1 : one > other ? 1 : 0);
		return {
			classes,
			own,
			signature: JSON.stringify([ordered([...classes]).map(([iri, { text, relations }]) => [
				iri,
				text,
				sorted(relations)
			]), ordered([...own]).map(([path, relations]) => [path, sorted(relations)])])
		};
	}
	#carry({ classes, own, signature }) {
		this.#signature = signature;
		const id = this.model["@id"];
		for (const [path, relations] of own) this.#bindings.set(`${id}/${path}`, relations);
		for (const [iri, { text, relations }] of classes) {
			this.#inlined.set(iri, { text });
			this.#bindings.set(`${iri}.descriptor.jsonld`, relations);
		}
	}
	/**
	* The copy a build registered that carries this very class object — the first of its workbench, or a copy of it
	* with other class objects —; none where no registration carries it.
	*/
	static carrying(type) {
		return BuiltWorkbench.#copies.find((copy) => [...copy.classes.values()].includes(type) || [...copy.#inlined.values()].some((inlined) => inlined.type === type));
	}
	/**
	* Hands the description of every copy to `describe`, called by the kernel of the 0field running from `running` at the
	* end of its start: the copy that 0field's own build marked counts as described, its kernel having described it, and
	* each other copy — registered before, in order, or later, as it registers — is described once, its outcome what
	* {@link BuiltWorkbench.ready} settles to. A copy another 0field's URL marks is that 0field's kernel's to describe.
	*/
	static describeWith(describe, running) {
		BuiltWorkbench.#describe = describe;
		const own = BuiltWorkbench.#running.get(running);
		if (own !== void 0) own.#settle(Promise.resolve());
		for (const copy of BuiltWorkbench.#copies) BuiltWorkbench.#begin(copy);
	}
	/**
	* Awaits, round by round, every beside form announced until then until it has registered or failed, and every copy
	* whose description has begun — a copy registered while it waits among them — until it is
	* {@link BuiltWorkbench.checked}, so none registered before programs begin is missed; from then on, the
	* refusal of a copy registered later, and of a binding made later, is handed to `tell`, once per copy, its
	* {@link BuiltWorkbench.ready} rejecting all the same. Answers the refusals of the copies it awaited and of each
	* binding refused until then, one per copy, and the error of each announced form that failed, none where each copy
	* was checked and no binding refused. A copy no kernel
	* describes — in a habitat whose kernel takes none over — is not awaited.
	*/
	static async describedBeforePrograms(tell) {
		const awaited = /* @__PURE__ */ new Set();
		const heard = /* @__PURE__ */ new Set();
		const refusals = [];
		for (;;) {
			const announced = [...BuiltWorkbench.#announced.values()].filter((announcement) => !heard.has(announcement));
			if (announced.length > 0) {
				for (const announcement of announced) heard.add(announcement);
				for (const outcome of await Promise.allSettled(announced.map((announcement) => announcement.promise))) if (outcome.status === "rejected") refusals.push(outcome.reason);
				continue;
			}
			const open = BuiltWorkbench.#copies.filter((copy) => copy.#begun && !awaited.has(copy));
			if (open.length === 0) break;
			for (const copy of open) awaited.add(copy);
			(await Promise.allSettled(open.map((copy) => copy.checked))).forEach((outcome, index) => {
				if (outcome.status === "fulfilled") return;
				refusals.push(outcome.reason);
				open[index].#untold = void 0;
			});
		}
		for (const copy of BuiltWorkbench.#copies) {
			if (copy.#untold === void 0) continue;
			refusals.push(copy.#untold.reason);
			copy.#untold = void 0;
		}
		BuiltWorkbench.#tell = tell;
		return refusals;
	}
	static #add(copy) {
		copy.#late = BuiltWorkbench.#tell !== void 0;
		BuiltWorkbench.#copies.push(copy);
		BuiltWorkbench.#begin(copy);
	}
	static #begin(copy) {
		const describe = BuiltWorkbench.#describe;
		if (describe === void 0 || copy.#begun || [...BuiltWorkbench.#running.values()].includes(copy)) return;
		copy.#begun = true;
		copy.#settle(Promise.resolve().then(() => describe(copy)));
	}
	static #handled() {
		const description = Promise.withResolvers();
		description.promise.catch(() => {});
		return description;
	}
	#settle(outcome) {
		if (this.#settled) return;
		this.#settled = true;
		outcome.then(() => {
			this.#checked = true;
			this.#check.resolve();
			this.#readyIfBound();
		}, (error) => {
			if (this.#late && !this.#refused) BuiltWorkbench.#tell?.(error);
			this.#refused = true;
			this.#check.reject(error);
			this.#description.reject(error);
		});
	}
	/**
	* Binds `type`, the class object a module of its build evaluated, to the class it inlines from another tree by the
	* origin IRI `iri`, as {@link Carrier.bind} hands it on: once its description is checked, the class is described by it
	* at once ({@link SmartObject.described}); before, the walk checking it describes it. Raises nothing into the module
	* evaluating it: the same class again changes nothing, and a binding refused — to a class it does not inline, to no
	* SmartObject class, to one described already with other methods, to another class than the one bound already, or of
	* a class whose descriptor the walk refused — rejects {@link BuiltWorkbench.ready}, is said once per copy, and is kept
	* for the class ({@link SmartObject.refused}); one refused before programs begin is among the refusals that keep them
	* from beginning.
	*/
	bind(iri, type) {
		const id = this.model["@id"];
		const inlined = this.#inlined.get(iri);
		if (inlined === void 0) return this.#refuse(/* @__PURE__ */ new Error(`the build carrying ${id} binds ${iri}, a class it does not inline`), type);
		if (inlined.type !== void 0) {
			if (inlined.type === type) return;
			return this.#refuse(/* @__PURE__ */ new Error(`the build carrying ${id} binds ${iri} to another class than the one bound already`), type);
		}
		inlined.type = type;
		if (inlined.refusal !== void 0) return this.#refuse(inlined.refusal.reason, type);
		if (inlined.checked === void 0) return;
		try {
			this.#described(iri, inlined, type);
		} catch (error) {
			return this.#refuse(error, type);
		}
		this.#unbound.delete(iri);
		this.#readyIfBound();
	}
	/**
	* How a relation the descriptor read at `at` names is bound: the class it inlines by that origin IRI, with its
	* descriptor's text; null where its build shows the relation dropped, which only a use may be; undefined where its
	* build binds it to nothing, so the walk resolves it as any relation.
	*/
	bindingOf(at, related) {
		const relations = this.#bindings.get(at);
		if (relations === void 0 || !Object.hasOwn(relations, related)) return void 0;
		const iri = relations[related];
		return iri === null ? null : {
			iri,
			text: this.#inlined.get(iri).text
		};
	}
	/**
	* Takes the description the walk checked, read at `at`, for the class it inlines by the origin IRI `iri`: describes
	* the class bound already, refused, naming it, where that is no SmartObject class or one described already with other
	* methods; and keeps it for the class to come otherwise, which {@link BuiltWorkbench.unbound} names until it binds.
	*/
	describeInlined(iri, descriptor, at) {
		const inlined = this.#inlined.get(iri);
		inlined.checked = {
			descriptor,
			at
		};
		if (inlined.type === void 0) return void this.#unbound.add(iri);
		this.#described(iri, inlined, inlined.type);
	}
	/**
	* Keeps `reason`, why the walk refused the descriptor it carries for the class it inlines by the origin IRI `iri`, for
	* that class: bound already or later, {@link SmartObject.methodsOf} raises it, as for a binding refused.
	*/
	refuseInlined(iri, reason) {
		const inlined = this.#inlined.get(iri);
		inlined.refusal = { reason };
		if (typeof inlined.type === "function") TypedSmartObject.refused(inlined.type, reason);
	}
	#described(iri, inlined, type) {
		if (!TypedSmartObject.isClass(type)) throw new Error(`the build carrying ${this.model["@id"]} binds ${iri} to no SmartObject class`);
		TypedSmartObject.described(type, inlined.checked.descriptor, inlined.checked.at);
	}
	#readyIfBound() {
		if (this.#checked && !this.#refused && this.#unbound.size === 0) this.#description.resolve();
	}
	#refuse(error, type) {
		if (typeof type === "function") TypedSmartObject.refused(type, error);
		if (this.#refused) return;
		this.#refused = true;
		this.#description.reject(error);
		if (BuiltWorkbench.#tell !== void 0) BuiltWorkbench.#tell(error);
		else this.#untold = { reason: error };
	}
	/**
	* The registration the 0field running from a URL marked as its own build's; none where none marked it. The mark is a
	* cooperation among the modules of one realm, which share this registry, and draws no line against code running
	* there: a module evaluated before the 0field's own module — where that 0field runs from source, its
	* `registerOwnBuild` registering nothing — can mark that 0field's URL with any workbench, and its kernel then reads
	* none of its own descriptors from the tree around it.
	*/
	static ofRunning(url) {
		return BuiltWorkbench.#running.get(url);
	}
	static #mark(running, built, release) {
		const marked = BuiltWorkbench.#running.get(running);
		if (marked !== void 0 && marked !== built) throw new Error(`${running} runs the 0field whose own build registered ${marked.model["@id"]} already, not ${built.model["@id"]}`);
		BuiltWorkbench.#running.set(running, built);
		built.#release = release;
	}
	/**
	* The workbench a build registered that a 0field IRI names, by its `@id`: at no ref, at `latest`, or at its own
	* version's tag, `v<version>`, or a range holding that version — the running 0field's own registration only where
	* its build shows that release; none for any other ref, a branch, a sha or a data ref among them, and for an IRI of
	* no registered workbench.
	*/
	static of(iri) {
		const named = OFieldIri.of(iri)?.model;
		if (named === void 0) return void 0;
		const built = BuiltWorkbench.#registered.get(`${named.namespace}/${named.name}`);
		return built?.answers(iri) ? built : void 0;
	}
	/**
	* Whether a 0field IRI names this copy: its `@id` at no ref, at `latest`, at its own version's tag, `v<version>`, or a
	* range holding that version; not at any other ref, a branch, a sha or a data ref among them, nor where the IRI names
	* a source or another workbench. A range names the running 0field's own registration only where its build shows the
	* release of that version, as a release run built it: a version registered alone shows none.
	*/
	answers(iri) {
		const named = OFieldIri.of(iri)?.model;
		const own = OFieldIri.ofWorkbench(this.model["@id"])?.model;
		if (named === void 0 || own === void 0 || named.source !== void 0 || named.namespace !== own.namespace || named.name !== own.name) return false;
		const { ref } = named;
		if (ref === void 0 || ref === "latest") return true;
		const { version } = this.model;
		const tag = `v${version}`;
		if (typeof version !== "string" || new Releases([tag]).named(ref) !== tag) return false;
		return !Releases.range.test(ref) || ![...BuiltWorkbench.#running.values()].includes(this) || this.#release === version;
	}
	/** The texts its build carries, by their path within the workbench — its `workbench.jsonld` among them. */
	get files() {
		return this.#carried.files;
	}
	/**
	* Fulfilled once this copy's descriptor graph is checked — every class it lists with all it reaches, an inlined class
	* not evaluated yet among them, from the texts it carries — and every class object bound until then is described;
	* rejected with the refusal where one of them, or what it reaches, is refused, a listed descriptor the copy lacks
	* among them. Evaluates no module. Pending until a kernel takes the description over, and in a habitat whose kernel
	* takes none over.
	*/
	get checked() {
		return this.#check.promise;
	}
	/** The origin IRIs of the inlined classes its checked graph reaches whose class objects are not bound yet. */
	get unbound() {
		return [...this.#unbound];
	}
	/**
	* Fulfilled once the kernel described this copy's whole closure — every class it lists with all it reaches, each
	* inlined class it reaches bound —; rejected with the refusal where one of them, or what it reaches, is refused, a
	* listed descriptor the copy lacks and a binding refused among them; pending while an inlined class it reaches is not
	* evaluated. A class's own closure may be described apart, as the kernel's `classOf` walks it, its own method entries
	* may stand and the import of its module may have finished before this settles: none of them shows the copy ready.
	* Pending until a kernel takes the description over, and in a habitat whose kernel takes none over — a browser's among
	* them —, where it shows nothing ready.
	*/
	get ready() {
		return this.#description.promise;
	}
	/** The classes its build carries, by the path a type names within the workbench. */
	get classes() {
		return this.#carried.classes;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/GitNotes.ts
/**
* Purpose: find the note of a commit in a notes tree, whether git has fanned
* the tree out or not.
*
* Intention: uses a {@link Folder} of a notes ref's tree, or a
* {@link GitSnapshot} of the ref's commit: a note is named by its commit's
* sha, and git splits that name into leading two-character folders, to any
* depth, as the tree grows. A storage of a notes ref asks it for the path of
* a note, and for the sha a path names; a reader holding a notes ref's
* commit, metatrom-ag/GitNotes among them, for the note itself.
*/
var GitNotes = class GitNotes extends TypedSmartObject {
	#folder;
	/** The notes tree at a folder. */
	constructor(folder) {
		super({ path: folder.path });
		this.#folder = folder;
	}
	/** Whether a ref holds notes, as git's `refs/notes/` does. */
	static held(ref) {
		return ref?.startsWith("refs/notes/") ?? false;
	}
	/** Whether a name is a note's: a commit's sha in full, SHA-1 or SHA-256, as git writes it. */
	static names(name) {
		return /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(name);
	}
	/**
	* The path of the note named by a sha: where it stands, flat or fanned out to whatever depth; where there is none,
	* where a new one goes — as deep as the notes already there are fanned out, flat in a tree with no fan-out.
	*/
	pathOf(sha) {
		if (!GitNotes.names(sha)) throw new Error(`a note is named by a commit's full sha: ${sha}`);
		return GitNotes.#paths(sha).find((path) => this.#folder.file(path).exists) ?? GitNotes.#fanned(sha, this.#depth(sha.length / 2 - 1));
	}
	/**
	* The bytes of the note a commit's sha names in a notes ref's commit, flat or fanned out to whatever depth, as
	* `git notes show` gives them, its sha in either case; a note kept at several depths joined as git joins them; none
	* where the commit has no note, or where the sha is no commit's full sha, which names no note. Refused as the
	* snapshot refuses a block on the way, a missing or a damaged one among them.
	*/
	static async read(snapshot, sha) {
		const lower = sha.toLowerCase();
		if (!GitNotes.names(lower)) return void 0;
		let note;
		for (const path of GitNotes.#paths(lower).reverse()) {
			const found = await snapshot.file(path);
			if (found !== void 0) note = note === void 0 ? found : GitNotes.#joined(note, found);
		}
		return note;
	}
	/**
	* The sha a path below the tree names, its folders joined to the file's name; none for a path that is no note's,
	* a fan-out folder being no note.
	*/
	static shaOf(path) {
		const names = path.split("/");
		if (!names.slice(0, -1).every((name) => /^[0-9a-f]{2}$/.test(name))) return void 0;
		const sha = names.join("");
		return GitNotes.names(sha) ? sha : void 0;
	}
	#depth(deepest) {
		let at = this.#folder;
		let depth = 0;
		while (depth < deepest) {
			const next = at.entries.find((entry) => isFolder(entry) && /^[0-9a-f]{2}$/.test(entry.name));
			if (next === void 0) break;
			at = next;
			depth++;
		}
		return depth;
	}
	static #paths(sha) {
		return Array.from({ length: sha.length / 2 }, (_, depth) => GitNotes.#fanned(sha, depth));
	}
	static #joined(first, second) {
		if (first.length === 0) return second;
		if (second.length === 0) return first;
		const kept = first.at(-1) === 10 ? first.subarray(0, -1) : first;
		const joined = new Uint8Array(kept.length + 2 + second.length);
		joined.set(kept);
		joined.set([10, 10], kept.length);
		joined.set(second, kept.length + 2);
		return joined;
	}
	static #fanned(sha, depth) {
		return [...Array.from({ length: depth }, (_, level) => sha.slice(level * 2, level * 2 + 2)), sha.slice(depth * 2)].join("/");
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/MountedWorkbench.ts
/**
* Purpose: let a running program's own types be what it names them by with
* no ref, from wherever it reads or writes, with its seedbank empty.
*
* Intention: one is the folder a running program mounts as the tree of
* its own workbench, for the realm — the sibling of a {@link BuiltWorkbench},
* pointing at a folder where that one holds carried texts. In Node, Deno and
* Bun the oField hook answers an IRI naming no ref of that workbench from the
* folder, so the storage, the kernel's classes and its fill read it there,
* and the fill counts it as held.
*/
var MountedWorkbench = class MountedWorkbench extends TypedSmartObject {
	static #mounted = /* @__PURE__ */ new Map();
	#folder;
	/**
	* Mounts the folder of a running program's own code as the tree of the workbench its `workbench.jsonld` names by
	* its `@id`, called by the program as it loads, before its model is restored, with its own `import.meta.url`.
	* Refused, naming both, where the folder does not hold the module at the URL it is handed; refused, naming it, where
	* the folder holds no `workbench.jsonld` or one naming no workbench by a 0field IRI of its own,
	* `0field://<namespace>/<Name>`, and where that workbench is mounted already at another folder; the same folder again
	* leaves the first mount as it is.
	*/
	static use(root, caller) {
		if (!holds(root, caller)) throw new Error(`a mounted folder holds the module mounting it: ${root.path} does not hold ${caller}`);
		const file = root.file("workbench.jsonld");
		if (!file.exists) throw new Error(`a mounted folder holds its workbench.jsonld: ${file.path}`);
		const id = file.readJsonObject()["@id"];
		const iri = OFieldIri.ofWorkbench(id);
		if (iri === void 0) throw new Error(`a mounted workbench.jsonld names its workbench by an @id, 0field://<namespace>/<Name>: ${file.path} names ${String(id)}`);
		const key = `${iri.model.namespace}/${iri.model.name}`;
		const held = MountedWorkbench.#mounted.get(key)?.folder;
		if (held !== void 0) {
			if (held.path === root.path) return;
			throw new Error(`${iri} is mounted already at ${held.path}, so ${root.path} is not mounted`);
		}
		const mounted = new MountedWorkbench({ "@id": iri.toString() });
		mounted.#folder = root;
		MountedWorkbench.#mounted.set(key, mounted);
	}
	/**
	* The workbench a program mounted that a 0field IRI names, by its `@id`, at no ref; none for any ref, `latest`, a
	* tag and a range among them, which name releases, and for an IRI of no mounted workbench.
	*/
	static of(iri) {
		const named = OFieldIri.of(iri)?.model;
		if (named === void 0 || named.source !== void 0 || named.ref !== void 0) return void 0;
		return MountedWorkbench.#mounted.get(`${named.namespace}/${named.name}`);
	}
	/** The folder its program mounted; none for one no program mounted, such as one restored from its model. */
	get folder() {
		return this.#folder;
	}
};
function holds(root, url) {
	const named = URL.parse(url);
	if (named?.protocol !== "file:" || !["", "localhost"].includes(named.hostname) || /%2f|%5c/i.test(named.pathname) || named.pathname.endsWith("/")) return false;
	return root.at(decodeURIComponent(named.pathname).replace(/^\/(?=[A-Za-z]:\/)/, "")).ancestors.some((ancestor) => ancestor.is(root));
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeOFieldHook.ts
/**
* Purpose: load a SmartObject by its 0field IRI from this host's disk.
*
* Intention: realizes {@link ModuleHook} for the `0field` scheme over Node's
* API — {@link NodeStores}, {@link ReadOnlyNodeFolder} — which Node, Deno and
* Bun all implement, leaving to the runtime loading the file it resolves. It
* reads a URI as an {@link OFieldIri}, a range through {@link Releases}, a
* branch from the {@link Workbench} the importing file belongs to, a URI naming
* no ref of a {@link MountedWorkbench} from its folder, and a tag, or a URI
* naming no ref, by the {@link Tags} of each store.
*/
var NodeOFieldHook = class extends TypedSmartObject {
	name = "0field";
	schemes = ["0field"];
	/**
	* The file a 0field IRI names: a tag or a sha from the stores, a range as the highest release of every store's tags
	* within it; a branch from the {@link Workbench} the importing file belongs to. Named with no ref, the importing
	* file's own workbench is the working tree it stands in, then a workbench the running program mounted, a
	* {@link MountedWorkbench}, is its folder, then the branch that {@link Workbench} checks out names it; elsewhere no
	* ref, or `latest`, is the latest release the stores hold. `0field://npm/…` it passes on, and so a file its tree
	* lacks; a tree this host lacks it refuses, naming where it looked.
	*/
	resolve(specifier, parentURL) {
		if (!specifier.startsWith("0field:")) return void 0;
		const iri = new OFieldIri(specifier);
		if (iri.model.namespace === "npm") return void 0;
		const entry = this.tree(specifier, parentURL).file(entryOf(iri));
		return entry.exists ? this.url(entry) : void 0;
	}
	/**
	* The tree a 0field IRI names on this host, as {@link NodeOFieldHook.resolve} finds it, whatever its subpath; refused,
	* naming where it looked, where there is none.
	*/
	tree(specifier, parentURL) {
		const { tree, missing } = this.#lookup(specifier, parentURL);
		if (tree === void 0) throw new Error(missing());
		return tree;
	}
	/** The tree a 0field IRI names on this host, as {@link NodeOFieldHook.tree} finds it; none where this host holds none. */
	find(specifier, parentURL) {
		return this.#lookup(specifier, parentURL).tree;
	}
	#lookup(specifier, parentURL) {
		const { source, namespace, name, ref } = new OFieldIri(specifier).model;
		if (source !== void 0) throw new Error(`oField sources are not read yet: ${source}`);
		const id = `${namespace}/${name}`;
		const repository = Workbench.above(parentURL === void 0 ? void 0 : this.folderOf(parentURL));
		const own = ref === void 0 ? repository?.own(id) ?? MountedWorkbench.of(specifier)?.folder : void 0;
		if (own !== void 0) return {
			tree: own,
			missing: () => ""
		};
		const wanted = ref ?? repository?.branch(id);
		const stores = this.stores();
		const homes = stores.map((store) => store.folder(`0field/${id}`));
		const tags = new Map(stores.flatMap((store) => Object.entries(new Tags(store, id).model)));
		const latest = wanted === void 0 || wanted === "latest";
		const range = !latest && Releases.range.test(wanted);
		const tag = new Releases([...tags.keys()]).named(wanted);
		const sha = tag === void 0 ? void 0 : tags.get(tag) ?? (latest ? void 0 : tag);
		const branch = latest || range || tags.has(wanted) ? void 0 : wanted;
		const checkout = branch === void 0 ? void 0 : repository?.checkout(id, branch);
		const trees = [...sha === void 0 ? [] : homes.map((home) => home.folder(sha)), ...checkout === void 0 ? [] : [checkout]];
		const tree = trees.find((folder) => folder.exists);
		const missing = () => {
			const looked = [...homes, ...trees].map((entry) => entry.path);
			const unlisted = branch === void 0 ? "" : repository === void 0 ? "; no repository above the importing file" : checkout === void 0 ? `; git lists no checkout of ${id} on ${branch} in ${repository.path}` : "";
			return `no ${wanted ?? "latest"} of ${id}, looked in: ${looked.join(", ") || "no store"}${unlisted}`;
		};
		return {
			tree,
			missing
		};
	}
	/** The stores in the order they are read, asked at each import. */
	stores() {
		return NodeStores.of().all;
	}
	/**
	* The folder holding the file a URL names, when it names one on this host.
	* Law: `folderOf(url(file))` holds `file`, `url(folderOf(url(file)).file(file.name))` being `url(file)` — sampled
	* in `NodeOFieldHook.test.ts`.
	*/
	folderOf(url) {
		return url.startsWith("file:") ? ReadOnlyNodeFolder.fromUrl(url).parent : void 0;
	}
	/**
	* The `file:` URL of a file: by its real path where its runtime loads by real paths, so one file is one module
	* however it is reached; elsewhere by the path it is named by.
	*/
	url(file) {
		return ReadOnlyNodeFolder.urlOf(this.model.realPaths ? ReadOnlyNodeFolder.native(file.path).real : file);
	}
};
/** The file a 0field IRI names within its tree: its subpath, or, naming none, the workbench's own SmartObject `<Name>.ts`. */
function entryOf(iri) {
	return iri.model.subpath ?? `${iri.model.name}.ts`;
}
/**
* The descriptor of what a 0field IRI names within its tree: the descriptor it names, the one beside the file it names,
* or, where it names a data file, that of the workbench's own SmartObject.
*/
function descriptorOf(iri) {
	const entry = entryOf(iri);
	if (entry.endsWith(".descriptor.jsonld")) return entry;
	if (/\.jsonld?$/.test(entry)) return `${iri.model.name}.descriptor.jsonld`;
	return descriptorBeside(entry) ?? `${entry}.descriptor.jsonld`;
}
/** The descriptor beside a module's file, by its path or name; none where it names no module. */
function descriptorBeside(path) {
	return /\.[jt]sx?$/.test(path) ? `${path.replace(/\.[jt]sx?$/, "")}.descriptor.jsonld` : void 0;
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/file-system/ReadOnlyNodeStorage.ts
/**
* Purpose: find what a SmartObject is stored as on this host's disk, and
* there the repositories that are SmartObjects themselves.
*
* Intention: realizes the {@link Storage} a Persistence uses, over
* Node's API, which Node, Deno and Bun all implement. It finds a tree
* through the {@link NodeOFieldHook}, an npm package's version through
* {@link NodeStores} and {@link Releases}, realizes a repository's root as
* its {@link Workbench}, and finds a note of a notes ref through {@link GitNotes}.
* What a build carries of a workbench it registered, a
* {@link BuiltWorkbench}, is read from there, before any tree.
*/
var ReadOnlyNodeStorage = class ReadOnlyNodeStorage extends TypedSmartObject {
	/**
	* The location an address names: a 0field IRI as it stands, refused unless in canonical form, a path or a `file:` URL
	* as its `file:` URL, a fragment dropped; no other scheme is read.
	*/
	location(address) {
		if (address === "") throw new Error("an empty address names no model");
		if (address.startsWith("0field:")) {
			const located = address.split("#")[0];
			if (ReadOnlyNodeStorage.#npm(located) === void 0) this.#parsed(located);
			return new OFieldIri(located).toString();
		}
		const scheme = /^([A-Za-z][A-Za-z\d+.-]+):/.exec(address)?.[1];
		if (scheme !== void 0 && scheme.toLowerCase() !== "file") throw new Error(`no storage here reads ${scheme}: ${address}`);
		const url = new URL(/^file:/i.test(address) ? address : ReadOnlyNodeFolder.urlOf(ReadOnlyNodeFolder.native(address)));
		if (url.search !== "") throw new Error(`a query names no file: ${address}`);
		url.hash = "";
		return url.href;
	}
	/**
	* Whether a text is stored at a location; none is where this host holds no tree the location names. A location in a
	* workbench a build registered is answered by what that build carries alone.
	*/
	async has(location) {
		return this.hasSync(location);
	}
	/** {@link ReadOnlyNodeStorage.has}, answered at once. */
	hasSync(location) {
		if (!location.startsWith("0field:")) return new ReadOnlyNodeFile(ReadOnlyNodeFolder.fromUrl(location).path).exists;
		const built = this.#built(location);
		if (built !== void 0) return built.path !== void 0 && built.files.has(built.path);
		const npm = ReadOnlyNodeStorage.#npm(location);
		if (npm !== void 0) return this.#packageDescriptor(npm) !== void 0;
		const { subpath, tree: address } = this.#parsed(location);
		const tree = new NodeOFieldHook().find(location, this.model.main);
		return tree !== void 0 && subpath !== void 0 && tree.file(ReadOnlyNodeStorage.#noted(tree, address.ref, subpath)).exists;
	}
	/**
	* Whether a location names a repository by its root — a `file:` URL, or a 0field IRI naming no subpath whose tree is
	* a git checkout; a tree in the stores holds no `.git`, whatever it commits, and is none.
	*/
	realizes(location) {
		const folder = this.#folder(location);
		return folder !== void 0 && Workbench.above(folder)?.path === folder.path;
	}
	/**
	* The Workbench a location names by its root, named by its root's real `file:` URL, so every address of one names
	* one, however a link on the way spells it; refused for a folder below a root, naming the root.
	*/
	realized(location) {
		const folder = this.#folder(location);
		const repository = folder === void 0 ? void 0 : Workbench.above(folder);
		if (folder === void 0 || repository === void 0) throw new Error(`no repository's root at ${location}`);
		if (repository.path !== folder.path) throw new Error(this.#below(location, repository));
		return Workbench.at(folder, ReadOnlyNodeFolder.urlOf(folder));
	}
	#folder(location) {
		let named;
		if (location.startsWith("0field:")) {
			if (ReadOnlyNodeStorage.#npm(location) !== void 0 || new OFieldIri(location).model.source !== void 0) return void 0;
			if (this.#parsed(location).subpath !== void 0) return void 0;
			const tree = new NodeOFieldHook().find(location, this.model.main);
			if (tree === void 0 || !(tree.folder(".git").exists || tree.file(".git").exists)) return void 0;
			named = ReadOnlyNodeFolder.native(tree.path);
		} else named = ReadOnlyNodeFolder.fromUrl(location);
		try {
			const real = named.real;
			return real.exists ? real : void 0;
		} catch {
			return;
		}
	}
	#below(location, repository) {
		return `${location} lies in the repository at ${repository.path}, which is named by its root`;
	}
	/**
	* The text at a location, read as UTF-8. A 0field IRI names a file in the tree the {@link NodeOFieldHook} finds for
	* it from the started file's place: a tag or a sha in the stores, a branch in its repository. An npm package's,
	* `0field://npm/<name>@<ref>`, names instead the node describing a version, `npm/<name>/<version>.descriptor.jsonld`,
	* beside the version folder its ref names among those the stores describe: exact, the highest within a range, the
	* latest for none, as {@link Releases} reads a ref. A file of the package names none. A location in a workbench a
	* build registered is the text that build carries there, refused where it carries none.
	*/
	async get(location) {
		return this.getSync(location);
	}
	/** {@link ReadOnlyNodeStorage.get}, answered at once. */
	getSync(location) {
		const built = this.#built(location);
		if (built !== void 0) {
			const text = built.path === void 0 ? void 0 : built.files.get(built.path);
			if (text === void 0) throw new Error(`no model at ${location}`);
			return text;
		}
		const file = this.#file(location);
		if (!file.exists) {
			const folder = location.startsWith("0field:") ? void 0 : this.#folder(location);
			const repository = folder === void 0 ? void 0 : Workbench.above(folder);
			throw new Error(repository === void 0 || repository.path === folder?.path ? `no model at ${location}` : this.#below(location, repository));
		}
		const bytes = file.read();
		try {
			return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
		} catch (error) {
			throw new Error(`a model is UTF-8: ${location}`, { cause: error });
		}
	}
	/**
	* The location of every text below an address, sorted: every name beginning with `.` skipped — a worktree's `.git`
	* among them — and, in a tree, every name a 0field IRI cannot hold as it stands, one with `#`, `%` or `?`. Below an
	* address in a workbench a build registered, what that build carries there. None below a folder on disk, in a tree
	* this host holds, or in a build, where nothing is stored; refused, naming the address, where a file stands there.
	*/
	async list(address) {
		return this.listSync(address);
	}
	/** {@link ReadOnlyNodeStorage.list}, answered at once. */
	listSync(address) {
		const located = this.location(address);
		const fileThere = () => /* @__PURE__ */ new Error(`no folder at ${located}: a file stands there`);
		const built = this.#built(located);
		if (built !== void 0) {
			if (this.hasSync(located)) throw fileThere();
			const { tree } = this.#parsed(located);
			const below = built.path === void 0 ? "" : `${built.path}/`;
			return [...built.files.keys()].filter((path) => path.startsWith(below) && !/(^|\/)\.|[#%?]/.test(path)).map((path) => new OFieldIri({
				...tree,
				subpath: path
			}).toString()).sort();
		}
		const { folder, at, held } = located.startsWith("0field:") ? this.#oFieldFolder(located) : {
			folder: ReadOnlyNodeFolder.fromUrl(located),
			at: (file) => ReadOnlyNodeFolder.urlOf(file),
			held: () => true
		};
		if (!folder.exists) {
			if (this.hasSync(located)) throw fileThere();
			return [];
		}
		return [...new Set([...stored(folder)].filter(held).map(at))].sort();
	}
	#built(location) {
		if (!location.startsWith("0field:")) return void 0;
		const built = BuiltWorkbench.of(location);
		return built === void 0 ? void 0 : {
			files: built.files,
			path: this.#parsed(location).subpath
		};
	}
	#file(location) {
		if (!location.startsWith("0field:")) return new ReadOnlyNodeFile(ReadOnlyNodeFolder.fromUrl(location).path);
		const npm = ReadOnlyNodeStorage.#npm(location);
		if (npm !== void 0) {
			const descriptor = this.#packageDescriptor(npm);
			if (descriptor === void 0) throw new Error(`no model at ${location}`);
			return descriptor;
		}
		const { tree, subpath } = this.#tree(location);
		if (subpath === void 0) throw new Error(`a 0field URI names a model by its subpath: ${location}`);
		return tree.file(subpath);
	}
	#oFieldFolder(location) {
		const { tree, subpath, address } = this.#tree(location);
		const folder = subpath === void 0 ? tree : tree.folder(subpath);
		const notes = GitNotes.held(address.ref) && subpath === void 0;
		const named = (below) => notes ? GitNotes.shaOf(below) ?? below : below;
		return {
			folder,
			at: (file) => `${new OFieldIri({
				...address,
				subpath: named(file.path.slice(tree.path.length + 1))
			})}`,
			held: (file) => !/[#%?]/.test(file.path.slice(tree.path.length + 1))
		};
	}
	#tree(location) {
		const { subpath, tree } = this.#parsed(location);
		const folder = new NodeOFieldHook().tree(location, this.model.main);
		return {
			tree: folder,
			subpath: subpath === void 0 ? void 0 : ReadOnlyNodeStorage.#noted(folder, tree.ref, subpath),
			address: tree
		};
	}
	static #npm(location) {
		const { source, namespace, name, ref, subpath } = new OFieldIri(location).model;
		if (namespace !== "npm") return void 0;
		if (source !== void 0 || subpath !== void 0) throw new Error(`a model is stored with a SmartObject, or as an npm package, not in an npm package: ${location}`);
		return {
			name,
			ref
		};
	}
	#packageDescriptor({ name, ref }) {
		const suffix = ".descriptor.jsonld";
		const nodes = NodeStores.of().all.flatMap((store) => {
			return store.folder(`npm/${name}`).entries.filter((entry) => entry.name.endsWith(suffix)).map((entry) => entry);
		});
		const version = new Releases(nodes.map((node) => node.name.slice(0, -18))).named(ref);
		return nodes.find((node) => node.name === `${version}${suffix}`);
	}
	#parsed(address) {
		const { subpath, ...tree } = new OFieldIri(address.split("#")[0]).model;
		if (tree.namespace === "npm") throw new Error(`a model is stored with a SmartObject, not in an npm package: ${address}`);
		if (subpath !== void 0 && /[%?]/.test(subpath)) throw new Error(`a model's subpath holds no % or ?: ${address}`);
		return {
			subpath,
			tree
		};
	}
	static #noted(tree, ref, subpath) {
		return GitNotes.held(ref) && GitNotes.names(subpath) ? new GitNotes(tree).pathOf(subpath) : subpath;
	}
};
function* stored(folder) {
	for (const entry of folder.entries.filter((entry) => !entry.name.startsWith("."))) if (entry instanceof ReadOnlyNodeFolder) yield* stored(entry);
	else yield entry;
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeReleaseHook.ts
/**
* Purpose: run every SmartObject of a process on the one 0field that
* started it.
*
* Intention: realizes {@link ModuleHook} over this host's disk, for the
* 0field a SmartObject carries as released.
*/
var NodeReleaseHook = class NodeReleaseHook extends TypedSmartObject {
	/** The first line of a released 0field. */
	static banner = "// @ts-self-types=\"./0field.d.ts\"";
	name = "0field";
	/**
	* The running 0field its model names, for a carried release a file on disk imports: a `0field.js` whose
	* first line is the {@link NodeReleaseHook.banner}, ended by LF or CRLF and after a byte order mark a checkout
	* may write. So both extend the same SmartObject and nothing starts twice. Any other file of that name is no
	* release, and passes on.
	*/
	resolve(specifier, parentURL) {
		if (!/^(\.{0,2}\/|file:)/.test(specifier) || !specifier.endsWith("/0field.js")) return void 0;
		if (!parentURL?.startsWith("file:")) return void 0;
		const url = new URL(specifier, parentURL).href;
		if (url === this.model.running) return void 0;
		const release = new ReadOnlyNodeFile(ReadOnlyNodeFolder.fromUrl(url).path);
		if (!release.exists) return void 0;
		const head = new TextDecoder().decode(release.head(NodeReleaseHook.banner.length + 5));
		return /^\uFEFF?(.*?)\r?\n/.exec(head)?.[1] === NodeReleaseHook.banner ? this.model.running : void 0;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/RunningOFieldHook.ts
/**
* Purpose: a SmartObject that imports one of the running 0field's own
* classes at a range that 0field satisfies runs on that very class, rather
* than on a second copy of its workbench loaded beside it.
*
* Intention: realizes {@link ModuleHook} for the 0field its model names as
* running, put by {@link NodeKernel} right after {@link NodeReleaseHook},
* so Deno and Bun take it too. It answers what
* {@link BuiltWorkbench.ofRunning} registered for that 0field and
* {@link BuiltWorkbench.of} names — the rule {@link NodeKernel.classOf}
* reads by — and passes every other specifier on to the hooks after it.
*/
var RunningOFieldHook = class RunningOFieldHook extends TypedSmartObject {
	static #scheme = "running-0field:";
	name = "running 0field";
	schemes = ["0field"];
	/**
	* A URL of its own for a 0field IRI that names the running 0field's own workbench at a range — one the release its
	* build shows satisfies, as {@link BuiltWorkbench.of} answers it — with a `.ts` subpath at which that registration
	* carries a SmartObject class; none for any other specifier, an exact version, a sha, a branch, no ref and `latest`
	* among them.
	*/
	resolve(specifier, _parentURL) {
		if (!specifier.startsWith("0field:")) return void 0;
		const named = OFieldIri.of(specifier)?.model;
		if (named?.ref === void 0 || !Releases.range.test(named.ref) || named.subpath?.endsWith(".ts") !== true) return void 0;
		const own = BuiltWorkbench.ofRunning(this.model.running);
		if (own === void 0 || BuiltWorkbench.of(specifier) !== own) return void 0;
		const path = named.subpath.slice(0, -3);
		return TypedSmartObject.isClass(own.classes.get(path)) ? `${RunningOFieldHook.#scheme}${encodeURIComponent(path)}` : void 0;
	}
	/** The module at a URL {@link RunningOFieldHook.resolve} gave: the registered class, by default and by its name. */
	load(url) {
		if (!url.startsWith(RunningOFieldHook.#scheme)) return void 0;
		const path = decodeURIComponent(url.slice(RunningOFieldHook.#scheme.length));
		const running = JSON.stringify(this.model.running);
		return {
			format: "module",
			source: [
				`import { BuiltWorkbench } from ${running}`,
				`const carried = BuiltWorkbench.ofRunning(${running}).classes.get(${JSON.stringify(path)})`,
				"export default carried",
				`export { carried as ${JSON.stringify(path.split("/").pop())} }`,
				""
			].join("\n")
		};
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/relations/Arcs.ts
/**
* Purpose: lead from one SmartObject to SmartObjects of one class, by the
* ids its model names.
*
* Intention: the abstract SmartObject a relation extends with the shape of
* its model; uses a {@link Restoring}, and names no format and no
* storage.
*/
var Arcs = class Arcs extends TypedSmartObject.Class {
	static #restoring;
	static #made = /* @__PURE__ */ new WeakMap();
	#type;
	#from;
	/**
	* The arcs its data names, to SmartObjects of `type`. Each is created, once per id, by the {@link Restoring} that
	* made `from` — where a persistence said so through {@link Arcs.made} — else by the process's one, put in use by
	* {@link Arcs.use}, so a link resolves where its data came from and a cycle of relations is walked like any graph;
	* one of another class is refused, as what is restored is input. Given `from` in place of `type`, its class is named
	* as a type alone, where importing its value would load a second copy of it or fail: what is restored is checked as
	* a SmartObject, its class the one its stored `@type` names.
	*/
	constructor(model, type, from) {
		super(model);
		const named = typeof type === "function";
		this.#type = named ? type : TypedSmartObject;
		this.#from = named ? from : type;
	}
	/** Makes `restoring` the one every relation of this process creates its SmartObjects by. */
	static use(restoring) {
		Arcs.#restoring = restoring;
	}
	/** Records that `restoring` made a SmartObject, so the relations it comes from restore through that one. */
	static made(made, restoring) {
		Arcs.#made.set(made, restoring);
	}
	/**
	* The SmartObject of `type` an id names, created by `from` where it is a {@link Restoring} — a persistence kept for
	* another repository — else by the one that made `from`, else by this process's — only of a vocabulary's types,
	* where one is named; refused before one is in use, or where it is of another class.
	*/
	static async restore(id, type, vocabulary, from) {
		const restored = await Arcs.#by(id, from).restore(id, vocabulary);
		if (!(restored instanceof type)) throw new TypeError(`${id} restores as a ${restored.constructor.name}, not a ${type.name}`);
		return restored;
	}
	/** Whether anything is stored at an id, as `from` tells it where it is a {@link Restoring}, else the one that made it, else this process's. */
	static has(id, from) {
		return Arcs.#by(id, from).has(id);
	}
	static #by(id, from) {
		const restoring = (from instanceof TypedSmartObject ? Arcs.#made.get(from) : void 0) ?? (Arcs.#restores(from) ? from : void 0) ?? Arcs.#restoring;
		if (restoring === void 0) throw new Error(`no persistence restores ${id}: the 0field has not started one`);
		return restoring;
	}
	static #restores(given) {
		return typeof given?.restore === "function" && typeof given.has === "function";
	}
	/** Whether a value can be the id of a SmartObject: a string, not empty. */
	static isId(value) {
		return typeof value === "string" && value !== "";
	}
	/** The SmartObject at the head of the arc an id names. */
	head(id) {
		return Arcs.restore(id, this.#type, void 0, this.#from);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/relations/Relation.ts
/**
* Purpose: reach the one SmartObject a model names.
*
* Intention: the {@link Arcs} of one id, its model a relation's data.
*/
var Relation = class Relation extends Arcs {
	constructor(model, type, from) {
		if (!Relation.isId(model?.relation)) throw new TypeError(`a Relation names the id of a SmartObject, { "relation": <id> }: ${JSON.stringify(model)}`);
		super(model, type, from);
	}
	/** The SmartObject it names, created only when asked for. */
	get() {
		return this.head(this.model.relation);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/relations/RelationList.ts
/**
* Purpose: reach the SmartObjects a model names, in their order.
*
* Intention: the {@link Arcs} of ids in order, its model a list.
*/
var RelationList = class extends Arcs {
	constructor(model, type, from) {
		if (!Array.isArray(model?.list) || !model.list.every(Arcs.isId)) throw new TypeError(`a RelationList names the ids of SmartObjects in order, { "list": [<id>, …] }: ${JSON.stringify(model)}`);
		super(model, type, from);
	}
	/** How many it names. */
	get length() {
		return this.model.list.length;
	}
	/** The SmartObject at a place, counted from 0; refused where it names none. */
	at(index) {
		const id = this.model.list[index];
		return id === void 0 ? Promise.reject(/* @__PURE__ */ new RangeError(`a RelationList of ${this.length} has no place ${index}`)) : this.head(id);
	}
	/** Each SmartObject in order, created as it is reached, a repeated id the same SmartObject. */
	async *[Symbol.asyncIterator]() {
		for (const id of this.model.list) yield await this.head(id);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/relations/RelationMap.ts
/**
* Purpose: reach the SmartObjects a model names, each by its key.
*
* Intention: the {@link Arcs} of ids by key, its model a map.
*/
var RelationMap = class extends Arcs {
	constructor(model, type, from) {
		const map = model?.map;
		if (typeof map !== "object" || map === null || Array.isArray(map) || !Object.values(map).every(Arcs.isId)) throw new TypeError(`a RelationMap names the ids of SmartObjects by key, { "map": { <key>: <id> } }: ${JSON.stringify(model)}`);
		super(model, type, from);
	}
	/** The keys it names a SmartObject by. */
	get keys() {
		return Object.keys(this.model.map);
	}
	/** The SmartObject of a key; refused where the key names none. */
	get(key) {
		const id = Object.hasOwn(this.model.map, key) ? this.model.map[key] : void 0;
		return id === void 0 ? Promise.reject(/* @__PURE__ */ new RangeError(`a RelationMap has no key ${JSON.stringify(key)}`)) : this.head(id);
	}
	/** Each SmartObject with its key, created as it is reached. */
	async *[Symbol.asyncIterator]() {
		for (const [key, id] of Object.entries(this.model.map)) yield [key, await this.head(id)];
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/relations/RelationSet.ts
/**
* Purpose: reach the SmartObjects a model names, each once.
*
* Intention: the {@link Arcs} of ids each named once, its model a set.
*/
var RelationSet = class extends Arcs {
	constructor(model, type, from) {
		if (!Array.isArray(model?.set) || !model.set.every(Arcs.isId)) throw new TypeError(`a RelationSet names the ids of SmartObjects, { "set": [<id>, …] }: ${JSON.stringify(model)}`);
		const seen = /* @__PURE__ */ new Set();
		const twice = model.set.find((id) => seen.size === seen.add(id).size);
		if (twice !== void 0) throw new TypeError(`a RelationSet names each SmartObject once, ${twice} twice`);
		super(model, type, from);
	}
	/** How many it names. */
	get size() {
		return this.model.set.length;
	}
	/** Whether it names the SmartObject of an id. */
	has(id) {
		return this.model.set.includes(id);
	}
	/** Each SmartObject, created as it is reached. */
	async *[Symbol.asyncIterator]() {
		for (const id of this.model.set) yield await this.head(id);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/JsonLd.ts
/**
* Purpose: hold a SmartObject's model and type as the JSON-LD a node is
* stored as.
*
* Intention: what a `Persistence` reads and writes a stored text
* with, each the other's inverse, but for an empty RelationMap under no
* `@index` term, which reads back as an empty RelationSet; its links are the data of
* {@link Relation}, {@link RelationList}, {@link RelationSet} and
* {@link RelationMap}, its ids {@link OFieldIri}s where they name the 0field.
* A {@link Workbench} is the one node that carries its own `@context`, the
* dictionary of its words, which a node naming it reads its terms through.
*/
var JsonLd = class JsonLd extends TypedSmartObject {
	/** The deepest a node nests its arrays and objects. */
	static depth = 128;
	/**
	* The type and model of the node a text holds, read from `location`; `context` hands out the text held at an
	* address. Refused, naming the location, where the text holds no node.
	*
	* A node is one JSON object, nesting at most {@link JsonLd.depth} deep. It keeps its `@id`, or `location` where it
	* names none, and every id it names is made absolute against `location` — JSON-LD's own base — one naming its
	* scheme taken as it stands, but for a 0field IRI naming no ref of the same SmartObject as a tree read at a ref that
	* pins it — a sha, a version, a range — which names that tree, its context and its type among them, where at a head
	* — no ref, `latest`, a branch, a data ref — it stands; a `file:` id is refused in a node not read from a file, so what a tree holds cannot read
	* this host's disk. Its links become the relations' data: `{"@id"}` a Relation's `{"relation"}`, a plain array of
	* them a RelationSet's `{"set"}`, `@list` a RelationList's `{"list"}`, an array of `{"@id", "@index"}` a
	* RelationMap's `{"map"}`, `{"@set"}` a set as well, so an empty one has a form; a blank node's `_:` stays data. `@context` and `@type` leave the model: the type is the
	* IRI its `@type` names, a term of its context — inline or held at the address it names — as the context defines
	* it, or else expanded through its `@vocab`; a type naming no ref of the workbench whose context the node names at a
	* ref that pins it — a version, a range — takes that ref. A context holds `@vocab` and term definitions: an IRI, or an object of
	* `@id`, `@type: "@id"` and `@container` `@set`, `@list` or `@index`. A value under a term of type `@id` is read
	* as the links it names — a string a Relation's, an array of strings under `@set` a RelationSet's, under `@list` a
	* RelationList's, an object of strings under `@index` a RelationMap's, an empty object an empty one — whatever shape it has otherwise reads as
	* above. A node of type Workbench keeps its inline `@context` in its model, as `@context`: the workbench carries its own.
	* A context at a root's `corpus.jsonld` or `context.jsonld`, the names of its `workbench.jsonld` before, is refused.
	*/
	async read(text, location, context) {
		const node = object(parsed(() => text, `not JSON: ${location}`), `a node is a JSON object: ${location}`);
		if (nesting(node) > JsonLd.depth) throw new Error(`a node nests at most ${JsonLd.depth} deep: ${location}`);
		const { "@context": held, "@type": type, "@id": own, ...data } = node;
		const id = own === void 0 ? location : absolute(own, location);
		const dictionary = await this.#dictionary(held, location, context);
		const fields = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, coerced(dictionary.terms.get(key), value, location) ?? this.#data(value, location)]));
		const expanded = pinnedTo(this.#type(type, dictionary, location), location);
		const named = typeof held === "string" ? pinnedTo(expanded, absolute(held, location)) : expanded;
		if (OFieldIri.unpinned(named) !== Workbench.type) return {
			type: named,
			model: {
				"@id": id,
				...fields
			}
		};
		if (typeof held !== "object" || held === null || Array.isArray(held)) throw new Error(`a Workbench carries its own @context, inline: ${location}`);
		return {
			type: named,
			model: {
				"@id": id,
				"@context": held,
				...fields
			}
		};
	}
	/**
	* The text a model is stored as, of the type it names, at `location` where one is given; its ids as they stand, a
	* `file:` one relative to a `file:` location. An empty RelationMap under no `@index` term is written as an empty set's
	* `{"@set": []}`, so it reads back as an empty RelationSet.
	*
	* A model holding an `@context` is a workbench's: the node carries it as its own dictionary, its `@type` the term the
	* dictionary defines for the type where it defines one. Each field whose term in it is of type `@id` and has the
	* container its relation takes — none for a Relation, `@set`, `@list`, `@index` — is written as plain strings, an oField
	* id of the node's own SmartObject and ref relative to `location`.
	*
	* A type that is a term at the root of a workbench — `0field://<namespace>/<Name>/<Term>` — or lies in a folder of it,
	* each segment a term, names that workbench's `workbench.jsonld`, the dictionary of its words, and is written in them where
	* that dictionary is given, a type in a folder by its term only where the dictionary defines it as that type, as
	* {@link JsonLd.dictionary} loads it: each field as a workbench's own is. One pinned to a ref — a sha, a version, a
	* range — names that workbench's `workbench.jsonld` at the same ref and is written as its IRI, so the ref stays with the
	* node; one outside an oField vocabulary, or at a head ref — a branch, a data ref — is written as its IRI, with no
	* context. Written to a `file:`
	* location, every `file:` id — its own among them — is relative to it, so a tree of nodes committed and read from
	* anywhere else names its own places there.
	*/
	write(model, type, location, dictionary) {
		const { "@id": own, "@context": held, ...data } = model;
		const id = typeof own === "string" ? relativeTo(own, location) : own;
		const term = type.slice(type.lastIndexOf("/") + 1);
		const context = held ?? contextOf$1(type);
		const terms = dictionaryOf(held ?? (context === void 0 ? void 0 : dictionary))?.terms;
		const at = OFieldIri.of(type)?.model;
		const named = held === void 0 && at?.ref === void 0 && at?.subpath === term || terms?.get(term)?.id === type ? term : type;
		const typed = context === void 0 ? {
			"@id": id,
			"@type": type
		} : {
			"@context": context,
			"@id": id,
			"@type": named
		};
		const fields = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, plain(terms?.get(key), value, location) ?? this.#linked(value, location)]));
		return `${JSON.stringify({
			...typed,
			...fields
		}, null, 2)}\n`;
	}
	/**
	* The dictionary a model of a type is written in, its workbench's `workbench.jsonld` loaded as {@link JsonLd.read} loads
	* the context a node names; none for a model holding its own, a workbench's, or a type written whole.
	*/
	async dictionary(model, type, location, context) {
		const address = model["@context"] === void 0 ? contextOf$1(type) : void 0;
		return address === void 0 ? void 0 : (await this.#dictionary(address, location, context)).held;
	}
	/** Every id the relations of a model name, in the order they stand. */
	relations(model) {
		const ids = [];
		const pending = [model];
		for (let value = pending.pop(); value !== void 0; value = pending.pop()) {
			const related = relationOf(value);
			if (related !== void 0) ids.push(...related.ids);
			else if (typeof value === "object" && value !== null) pending.push(...Object.values(value).reverse());
		}
		return ids;
	}
	#linked(value, location) {
		const related = relationOf(value);
		if (related === void 0) {
			if (Array.isArray(value)) return value.map((item) => this.#linked(item, location));
			if (typeof value !== "object" || value === null) return value;
			return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.#linked(item, location)]));
		}
		const links = related.ids.map((id) => ({ "@id": relativeTo(id, location) }));
		if (related.kind === "relation") return links[0];
		if (related.kind === "list") return { "@list": links };
		if (links.length === 0) return { "@set": [] };
		if (related.kind === "set") return links;
		return Object.keys(value.map).map((key, at) => ({
			...links[at],
			"@index": key
		}));
	}
	#type(type, dictionary, location) {
		if (typeof type !== "string" || type === "") throw new Error(`a node names its @type: ${location}`);
		if (type.includes(":")) return type;
		if (!isTerm(type)) throw new Error(`not a term: ${type}, in ${location}`);
		const defined = dictionary.terms.get(type)?.id;
		if (defined !== void 0 && defined.includes(":")) return defined;
		if (dictionary.vocab === void 0) throw new Error(`a context holds @vocab and term definitions: ${JSON.stringify(dictionary.held) ?? "none"}, in ${location}`);
		return `${dictionary.vocab}${type}`;
	}
	async #dictionary(held, location, context) {
		let inline = held;
		if (typeof held === "string") {
			const address = absolute(held, location);
			if (RETIRED_CONTEXTS.includes(OFieldIri.of(address)?.model.subpath ?? "")) throw new Error(`a node names its workbench's workbench.jsonld, not ${address}: ${location}`);
			const text = await context(address);
			inline = object(parsed(() => text, `not JSON: ${address}`), `a context is a JSON object: ${address}`)["@context"];
		}
		return dictionaryOf(inline) ?? {
			terms: /* @__PURE__ */ new Map(),
			held: inline
		};
	}
	#data(value, location) {
		if (Array.isArray(value)) {
			if (value.length > 0 && value.every(isLink)) return { set: value.map((link) => absolute(link["@id"], location)) };
			if (value.length > 0 && value.every(isIndexed)) return { map: this.#map(value, location) };
			return value.map((item) => this.#data(item, location));
		}
		if (typeof value !== "object" || value === null) return value;
		if (isLink(value)) return { relation: absolute(value["@id"], location) };
		const keys = Object.keys(value);
		if (keys.length === 1 && keys[0] === "@set") {
			const set = value["@set"];
			if (!Array.isArray(set) || !set.every(isLink)) throw new Error(`a @set holds links alone, in ${location}`);
			return { set: set.map((link) => absolute(link["@id"], location)) };
		}
		if (keys.length === 1 && keys[0] === "@list") {
			const list = value["@list"];
			if (!Array.isArray(list) || !list.every(isLink)) throw new Error(`a @list holds links alone, in ${location}`);
			return { list: list.map((link) => absolute(link["@id"], location)) };
		}
		if (Object.hasOwn(value, "@id") && typeof value["@id"] !== "string") throw new Error(`an @id is a string: ${JSON.stringify(value["@id"])}, in ${location}`);
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.#data(item, location)]));
	}
	#map(indexed, location) {
		const map = /* @__PURE__ */ new Map();
		for (const link of indexed) {
			if (map.has(link["@index"])) throw new Error(`an @index names one link, ${link["@index"]} twice, in ${location}`);
			map.set(link["@index"], absolute(link["@id"], location));
		}
		return Object.fromEntries(map);
	}
};
const RETIRED_CONTEXTS = ["corpus.jsonld", "context.jsonld"];
/** Whether a word is a term a vocabulary may define: a letter or `_`, then letters, digits, `_` or `-`. */
function isTerm(word) {
	return /^[A-Za-z_][\w-]*$/.test(word);
}
function dictionaryOf(inline) {
	if (typeof inline !== "object" || inline === null || Array.isArray(inline)) return void 0;
	let vocab;
	const terms = /* @__PURE__ */ new Map();
	for (const [key, value] of Object.entries(inline)) if (key === "@vocab") {
		if (typeof value !== "string") return void 0;
		vocab = value;
	} else {
		const term = termOf$1(value);
		if (key.startsWith("@") || term === void 0) return void 0;
		terms.set(key, term);
	}
	return {
		vocab,
		terms,
		held: inline
	};
}
function termOf$1(value) {
	if (typeof value === "string") return { id: value };
	if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
	const { "@id": id, "@type": kind, "@container": container, ...rest } = value;
	if (Object.keys(rest).length > 0 || id !== void 0 && typeof id !== "string" || kind !== void 0 && kind !== "@id") return void 0;
	const containers = {
		"@set": "set",
		"@list": "list",
		"@index": "index"
	};
	if (container !== void 0 && (typeof container !== "string" || !Object.hasOwn(containers, container))) return void 0;
	const link = kind === void 0 ? void 0 : container === void 0 ? "relation" : containers[container];
	return {
		...id === void 0 ? {} : { id },
		...link === void 0 ? {} : { link }
	};
}
function coerced(term, value, location) {
	const link = (item) => typeof item === "string" && !item.startsWith("_:");
	if (term?.link === "relation") return link(value) ? { relation: absolute(value, location) } : void 0;
	if ((term?.link === "set" || term?.link === "list") && Array.isArray(value) && value.every(link)) {
		const ids = value.map((item) => absolute(item, location));
		return term.link === "set" ? { set: ids } : { list: ids };
	}
	if (term?.link === "index" && typeof value === "object" && value !== null && !Array.isArray(value)) {
		const entries = Object.entries(value);
		if (entries.every(([, item]) => link(item))) return { map: Object.fromEntries(new Map(entries.map(([key, item]) => [key, absolute(item, location)]))) };
	}
}
function contextOf$1(type) {
	const named = OFieldIri.of(type)?.model;
	const held = named?.ref === void 0 || OFieldIri.isPinned(named.ref);
	return named !== void 0 && held && named.subpath !== void 0 && named.subpath.split("/").every(isTerm) ? Workbench.stored(type) : void 0;
}
function plain(term, value, location) {
	const related = relationOf(value);
	if (term?.link === void 0 || related === void 0 || related.kind !== (term.link === "index" ? "map" : term.link)) return void 0;
	const ids = related.ids.map((id) => relativeIn(id, location));
	if (related.kind === "relation") return ids[0];
	if (related.kind !== "map") return ids;
	const keys = Object.keys(value.map);
	return Object.fromEntries(new Map(keys.map((key, at) => [key, ids[at]])));
}
function relativeIn(id, location) {
	const to = OFieldIri.of(id)?.model;
	const from = location === void 0 ? void 0 : OFieldIri.of(location)?.model;
	if (to?.subpath === void 0 || from?.subpath === void 0 || to.source !== from.source || to.namespace !== from.namespace || to.name !== from.name || to.ref !== from.ref) return relativeTo(id, location);
	const base = from.subpath.split("/").slice(0, -1);
	const target = to.subpath.split("/");
	let common = 0;
	while (common < base.length && common < target.length - 1 && base[common] === target[common]) common++;
	const path = [...Array(base.length - common).fill(".."), ...target.slice(common)].join("/");
	return path.split("/")[0].includes(":") ? `./${path}` : path;
}
function absolute(reference, location) {
	if (typeof reference !== "string") throw new Error(`an @id is a string: ${JSON.stringify(reference)}, in ${location}`);
	let id;
	if (OFieldIri.isAbsolute(reference)) id = reference.split("#")[0];
	else {
		const base = OFieldIri.of(location);
		try {
			if (base !== void 0) id = base.resolve(reference).toString();
			else {
				const url = new URL(reference, location);
				url.hash = "";
				id = url.href;
			}
		} catch (error) {
			throw new Error(`not a link: ${reference}, in ${location}`, { cause: error });
		}
	}
	if (/^file:/i.test(id) && !location.startsWith("file:")) throw new Error(`a node not read from a file names no file: ${reference}, in ${location}`);
	return pinnedTo(id, location);
}
function pinnedTo(id, location) {
	const at = OFieldIri.of(location)?.model;
	if (at?.ref === void 0 || !OFieldIri.isPinned(at.ref)) return id;
	const named = OFieldIri.of(id)?.model;
	if (named === void 0 || named.ref !== void 0 || named.source !== at.source || named.namespace !== at.namespace || named.name !== at.name) return id;
	return `${new OFieldIri({
		...named,
		ref: at.ref
	})}`;
}
function relativeTo(id, location) {
	if (location === void 0 || !/^file:/i.test(location) || !/^file:/i.test(id)) return id;
	const from = new URL(location).pathname.split("/").slice(0, -1);
	const to = new URL(id).pathname.split("/");
	let common = 0;
	while (common < from.length && common < to.length - 1 && from[common] === to[common]) common++;
	if (common < 2) return id;
	const path = [...Array(from.length - common).fill(".."), ...to.slice(common)].join("/");
	return path.split("/")[0].includes(":") ? `./${path}` : path;
}
function nesting(value) {
	let deepest = 0;
	const pending = [[value, 1]];
	for (let next = pending.pop(); next !== void 0; next = pending.pop()) {
		const [item, depth] = next;
		if (typeof item !== "object" || item === null) continue;
		deepest = Math.max(deepest, depth);
		if (deepest > JsonLd.depth) return deepest;
		for (const child of Object.values(item)) pending.push([child, depth + 1]);
	}
	return deepest;
}
function relationOf(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
	const keys = Object.keys(value);
	if (keys.length !== 1) return void 0;
	const kind = keys[0];
	try {
		if (kind === "relation") return {
			kind,
			ids: [new Relation(value, TypedSmartObject).model.relation]
		};
		if (kind === "list") return {
			kind,
			ids: new RelationList(value, TypedSmartObject).model.list
		};
		if (kind === "set") return {
			kind,
			ids: new RelationSet(value, TypedSmartObject).model.set
		};
		if (kind === "map") return {
			kind,
			ids: Object.values(new RelationMap(value, TypedSmartObject).model.map)
		};
	} catch {}
}
function isLink(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	const keys = Object.keys(value);
	const id = value["@id"];
	return keys.length === 1 && keys[0] === "@id" && typeof id === "string" && !id.startsWith("_:");
}
function isIndexed(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	const { "@id": id, "@index": index, ...rest } = value;
	return Object.keys(rest).length === 0 && typeof id === "string" && !id.startsWith("_:") && typeof index === "string";
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/LayeredStorage.ts
/**
* Purpose: each address is read from the one storage it belongs to: the latest layer that claims it, every other
* address from the base storage.
*
* Intention: realizes the {@link Storage} a {@link Persistence} reads through, over the storage its host hands out and
* the storage each {@link PersistenceReader} hands out.
*/
var LayeredStorage = class extends TypedSmartObject {
	#base;
	#layers;
	/** Over a base storage and the layers above it, the latest last: each address or location is read from the latest layer that reads it, every other from the base. */
	constructor(base, layers) {
		super();
		this.#base = base;
		this.#layers = layers;
	}
	#of(address) {
		return this.#layers.findLast((layer) => layer.reads(address)) ?? this.#base;
	}
	location(address) {
		return this.#of(address).location(address);
	}
	get(location, afresh) {
		return this.#of(location).get(location, afresh);
	}
	getSync(location) {
		return this.#of(location).getSync(location);
	}
	list(address) {
		return this.#of(address).list(address);
	}
	listSync(address) {
		return this.#of(address).listSync(address);
	}
	has(location) {
		return this.#of(location).has(location);
	}
	hasSync(location) {
		return this.#of(location).hasSync(location);
	}
	realizes(location) {
		return this.#of(location).realizes(location);
	}
	realized(location) {
		return this.#of(location).realized(location);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/persistence/Persistence.ts
/**
* Purpose: keep SmartObjects beyond the process that created them.
*
* Intention: has the shape of the {@link Restoring} every relation asks
* for, and uses a {@link Host}: the {@link Storage} of the habitat it
* runs in, of the started file's place or of a place a program names; the
* class a type IRI names there; and the anchor it reads that place from,
* which it hands every {@link PersistenceReader} and {@link PersistenceWriter}
* registered, reading through a {@link LayeredStorage} over them. It reads and
* writes a stored text as {@link JsonLd}, and speaks to {@link Relation} and to each SmartObject's
* `Lifecycle`; a {@link Workbench} it puts as the `workbench.jsonld` of the root its `@id` names.
*/
var Persistence = class Persistence extends TypedSmartObject {
	static #writers = [];
	static #readers = [];
	static #realmPersistences = /* @__PURE__ */ new WeakMap();
	/**
	* Registers a writer beside those registered before, which {@link Persistence.put} delegates the I/O of the
	* locations its storage writes to — where several write one, the latest registered; called by a habitat or a
	* persistence layer as it loads. Returns what takes this registration away again.
	*/
	static useWriter(writer) {
		const registration = { writer };
		Persistence.#writers.push(registration);
		return () => {
			const at = Persistence.#writers.indexOf(registration);
			if (at !== -1) Persistence.#writers.splice(at, 1);
		};
	}
	/**
	* Registers a reader beside those registered before, through whose storage every persistence of the realm reads the
	* addresses it reads — where several read one, the latest registered — and every other address through its host's
	* storage; called by a persistence layer as it loads. Returns what takes this registration away again.
	*/
	static useReader(reader) {
		const registration = { reader };
		Persistence.#readers.push(registration);
		return () => {
			const at = Persistence.#readers.indexOf(registration);
			if (at !== -1) Persistence.#readers.splice(at, 1);
		};
	}
	/**
	* The type IRI a SmartObject was last restored from a stored text or put as, through any persistence of the realm;
	* `undefined` for one made in memory or realized by its host.
	*/
	static typeOf(smartObject) {
		const held = Persistence.#realmPersistences.get(smartObject);
		return held === void 0 ? void 0 : held.#types.get(smartObject);
	}
	/**
	* The persistence of the realm that last restored a SmartObject from a stored text or put it, so a SmartObject that
	* keeps no list of what leads to it asks that one; `undefined` for one made in memory or realized by its host.
	*/
	static of(smartObject) {
		return Persistence.#realmPersistences.get(smartObject);
	}
	#host;
	#place;
	#format = new JsonLd();
	#instances = /* @__PURE__ */ new Map();
	#types = /* @__PURE__ */ new WeakMap();
	#places = /* @__PURE__ */ new WeakMap();
	#realizing = /* @__PURE__ */ new WeakSet();
	/** Over a host that may still be starting, each call waiting for it; over the storage of a place where one is named. */
	constructor(host, place) {
		super();
		this.#host = host;
		this.#place = place;
	}
	/**
	* A persistence over the storage of another place — a folder, as a path — for a program that keeps what belongs to
	* a repository other than its own; its SmartObjects are its own, apart from this one's.
	*/
	at(place) {
		return new Persistence(this.#host, place);
	}
	/**
	* The SmartObject an address names, created once per id, whether reached by where it is stored or by the `@id` it
	* holds; refused, naming it, where nothing there restores — and, where a vocabulary is named, where its type is no
	* term of it, before its class is loaded, so reading data runs no code the reader did not choose.
	*
	* Each one created is named to {@link Relation} as made here, so its relations restore through this persistence
	* too, and its `restored()` is awaited before the restore that created it resolves — anyone reaching it meanwhile,
	* a cycle or another restore, gets it as made — a failure failing that restore, naming its id. What the storage
	* realizes rather than stores — a repository — is handed out the same way, one instance for every location naming
	* it, and is of no vocabulary.
	*/
	async restore(address, vocabulary) {
		const host = await this.#host;
		const storage = this.#storage(host);
		const location = storage.location(address);
		const restored = await this.#once(location, async () => {
			if (storage.realizes(location)) {
				if (vocabulary !== void 0) throw new Error(`${location} is what this host realizes, no term of ${vocabulary}`);
				return this.#realized(storage.realized(location), location);
			}
			const { type, model } = await this.#read(storage, location);
			termOf(type, vocabulary, location);
			const id = model["@id"];
			if (id !== location && storage.realizes(storage.location(id))) throw new Error(`${location} claims the @id ${id}, which this host realizes`);
			return id === location ? this.#created(host, type, model, location) : this.#once(id, () => this.#created(host, type, model, location));
		});
		if (vocabulary !== void 0 && this.#realizing.has(restored)) throw new Error(`${location} is a ${restored.constructor.name} this host realizes, no term of ${vocabulary}`);
		termOf(this.#types.get(restored) ?? "", vocabulary, location);
		return restored;
	}
	/**
	* Reads the text stored at an address again into the SmartObject held here for it, through its `update`, so whoever
	* observes it hears the keys a human changed there, and none where a put of its own reads back; nothing where
	* nothing here was restored from or put at that address. Refused, naming it, where the text there now holds another
	* type than the SmartObject was restored as, or refuses as a restore refuses.
	*/
	async reread(address) {
		const storage = this.#storage(await this.#host);
		const location = storage.location(address);
		const held = await this.#instances.get(location)?.catch(() => void 0);
		if (held === void 0 || this.#realizing.has(held)) return;
		const { type, model } = await this.#read(storage, location, true);
		if (type !== this.#types.get(held)) throw new Error(`${location} now holds a ${type}, where a ${this.#types.get(held)} was restored`);
		held.update(model);
	}
	#storage(host) {
		const anchor = host.anchor(this.#place);
		return new LayeredStorage(host.storage(this.#place), Persistence.#readers.map(({ reader }) => reader.storageFor(anchor)));
	}
	async #read(storage, location, afresh = false, context = contextOf(storage)) {
		return this.#format.read(await storage.get(location, afresh), location, context);
	}
	#realized(realized, location) {
		const id = realized.model["@id"];
		if (typeof id !== "string" || id === "") throw new Error(`a ${realized.constructor.name} realized at ${location} names no @id`);
		const held = () => {
			Relation.made(realized, this);
			this.#realizing.add(realized);
			this.#places.set(realized, /* @__PURE__ */ new Set([location, id]));
			return Promise.resolve(realized);
		};
		return id === location ? held() : this.#once(id, held);
	}
	/**
	* The type IRI of the node stored at an address, read through its `@context` as {@link Persistence.restore} reads
	* it, without loading its class; none for what the storage realizes; refused, as a restore is, where nothing there
	* is stored.
	*/
	async typeAt(address) {
		const stored = await this.#storedAt(address);
		return stored === void 0 ? void 0 : (await this.#read(stored.storage, stored.location)).type;
	}
	/**
	* The address of the `@context` the node stored at an address names, where it names one by address, and the id of
	* every relation of its model, in the order they stand — each as {@link Persistence.restore} reads it: absolute
	* against the address and, where it names no ref of the tree read at a ref that pins it, at that ref — without
	* loading its class; none for what the storage realizes; refused, as a restore is, where nothing there is stored or
	* it holds no node.
	*/
	async relationsAt(address) {
		const stored = await this.#storedAt(address);
		if (stored === void 0) return void 0;
		const contexts = contextOf(stored.storage);
		let context;
		const { model } = await this.#read(stored.storage, stored.location, false, (named) => (context = named, contexts(named)));
		return {
			context,
			relations: this.#format.relations(model)
		};
	}
	async #storedAt(address) {
		const storage = this.#storage(await this.#host);
		const location = storage.location(address);
		return storage.realizes(location) ? void 0 : {
			storage,
			location
		};
	}
	/** Whether anything is stored at an address — nothing where the place it names is not on this host; refused where it names no place. */
	async has(address) {
		const storage = this.#storage(await this.#host);
		const location = storage.location(address);
		return await storage.has(location) || storage.realizes(location);
	}
	/**
	* Stores SmartObjects at their `@id`s in one put, with every SmartObject held here that a relation of theirs names
	* and the storage lacks — so SmartObjects new together, a cycle among them, are stored together. A SmartObject
	* given with its type is put as that type; one alone, as it was restored or put before, and a new one as the
	* `static type` its own class declares, one it inherits left out. It replaces only what this
	* persistence read or wrote there. Refused, nothing written, where one names no `@id` of its own location or no
	* type, would not restore as it is put, would take a place this persistence did not read or write, relates to a
	* place written here that holds nothing and nothing held, or is — or claims the `@id` of — what the storage
	* realizes, where no writer registered writes one of their locations, naming it, or where their locations go
	* through more than one writer, naming each with its writer. It resolves once the writer has stored them, and
	* rejects as the writer rejects.
	*/
	async put(...given) {
		if (Persistence.#writers.length === 0) throw new Error("no writer registered");
		const host = await this.#host;
		const storage = this.#storage(host);
		const anchor = host.anchor(this.#place);
		const writers = Persistence.#writers.map(({ writer }) => ({
			writer,
			writable: writer.storageFor(anchor)
		}));
		const writerOf = (location) => writers.findLast(({ writable }) => writable.writes(location));
		const putting = /* @__PURE__ */ new Map();
		for (const item of given) {
			const [object, type] = Array.isArray(item) ? item : [item, void 0];
			putting.set(await this.#placed(storage, object), [object, type]);
		}
		const written = /* @__PURE__ */ new Map();
		const pending = [...putting];
		for (let next = pending.shift(); next !== void 0; next = pending.shift()) {
			const [location, [object, named]] = next;
			if (written.has(location)) continue;
			const { type, text, model } = await this.#written(storage, object, named, location);
			written.set(location, {
				smartObject: object,
				type,
				text
			});
			for (const related of this.#format.relations(model)) {
				const at = this.#writableAt(storage, writerOf, related);
				if (at === void 0 || written.has(at) || putting.has(at) || await storage.has(at) || storage.realizes(at)) continue;
				const held = await this.#instances.get(at)?.catch(() => void 0);
				if (held === void 0) throw new Error(`${model["@id"]} relates to ${related}, which is neither stored nor held`);
				pending.push([await this.#placed(storage, held), [held, void 0]]);
			}
		}
		const through = new Map([...written.keys()].map((location) => [location, writerOf(location)]));
		for (const [location, writer] of through) if (writer === void 0) throw new Error(`no writer registered writes ${location}`);
		const used = new Set(through.values());
		if (used.size > 1) {
			const named = [...through].map(([location, writer]) => `${location} (${writer.writer.constructor.name})`);
			throw new Error(`a put goes through one writer, and these go through ${used.size}: ${named.join(", ")}`);
		}
		await [...used][0]?.writable.put(new Map([...written].map(([location, { text }]) => [location, text])));
		for (const [location, { smartObject: object, type }] of written) this.#hold(object, type, location);
	}
	async #placed(storage, object) {
		const id = idOf(object);
		if (this.#realizing.has(object)) throw new Error(`${id} is a ${object.constructor.name} this host realizes, so it is never put`);
		const root = storage.location(id);
		if (storage.realizes(root)) throw new Error(`${id} names what this host realizes, so nothing is put there`);
		const location = object instanceof Workbench ? storage.location(Workbench.stored(id)) : root;
		const known = this.#places.get(object);
		if (known?.has(location)) return location;
		if (known !== void 0) throw new Error(`${id} was read from ${[...known][0]}, so it is put there, not at ${location}`);
		if (this.#instances.has(location) || this.#instances.has(id)) throw new Error(`${id} names a SmartObject held here already, so another is not put there`);
		if (await storage.has(location)) throw new Error(`${location} holds what this persistence did not read or write, so a put does not replace it`);
		return location;
	}
	/**
	* The text a SmartObject is stored as, the one a {@link Persistence.put} hands its writer, for a program that hands
	* the model to another realm itself: given with its type, written as that type; alone, as the type this persistence
	* restored or put it as, else the `static type` its own class declares. Its ids stand as they are, at no location;
	* nothing is stored. Refused as a put refuses, where it names no `@id` or no type, or would not restore as it is written.
	*/
	async written(given) {
		const [object, type] = Array.isArray(given) ? given : [given, void 0];
		return (await this.#written(this.#storage(await this.#host), object, type, void 0)).text;
	}
	async #written(storage, object, named, location) {
		const model = object.model;
		const id = idOf(object);
		const type = named ?? this.#types.get(object) ?? typeOfClass(object);
		if (type === void 0) throw new Error(`a ${object.constructor.name} is put with its type the first time: ${id}`);
		const at = location ?? id;
		const text = this.#format.write(model, type, location, await this.#format.dictionary(model, type, at, contextOf(storage)));
		await this.#readsBack(storage, text, at, type, model);
		return {
			type,
			text,
			model
		};
	}
	async #readsBack(storage, text, location, type, model) {
		const refused = (cause) => new Error(`${model["@id"]} would not restore as it is put`, cause === void 0 ? void 0 : { cause });
		let read;
		try {
			read = await this.#format.read(text, location, contextOf(storage));
		} catch (error) {
			throw refused(error);
		}
		if (read.type !== type || !same(read.model, model)) throw refused();
	}
	#hold(object, type, location) {
		const id = object.model["@id"];
		Relation.made(object, this);
		this.#types.set(object, type);
		Persistence.#realmPersistences.set(object, this);
		this.#places.set(object, /* @__PURE__ */ new Set([
			...this.#places.get(object) ?? [],
			location,
			id
		]));
		this.#instances.set(location, Promise.resolve(object));
		this.#instances.set(id, Promise.resolve(object));
	}
	/** Every SmartObject stored below an address, created as it is reached, each once; refused as {@link Persistence.restore} refuses. */
	async *all(address, vocabulary) {
		const host = await this.#host;
		const storage = this.#storage(host);
		for (const location of await storage.list(address)) yield await this.restore(location, vocabulary);
	}
	#writableAt(storage, writerOf, related) {
		let location;
		try {
			location = storage.location(related);
		} catch {
			return;
		}
		return writerOf(location) !== void 0 ? location : void 0;
	}
	#once(key, create) {
		const known = this.#instances.get(key);
		if (known !== void 0) return known;
		const created = create();
		this.#instances.set(key, created);
		created.catch(() => this.#instances.delete(key));
		return created;
	}
	async #created(host, type, model, location) {
		const id = model["@id"];
		let created;
		try {
			created = await host.classOf(type, this.#place);
		} catch (error) {
			throw new Error(`no module for the type ${type}, of ${id}`, { cause: error });
		}
		if (!TypedSmartObject.isClass(created)) throw new Error(`${type}.ts exports no SmartObject by default, for ${id}`);
		let restored;
		try {
			restored = new created(model);
		} catch (error) {
			throw new Error(`${type} refuses the model of ${id}`, { cause: error });
		}
		this.#hold(restored, type, location);
		try {
			await restored.restored();
		} catch (error) {
			throw new Error(`${id} fails to finish being restored`, { cause: error });
		}
		return restored;
	}
};
function same(a, b) {
	if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, at) => same(item, b[at]));
	if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return Object.is(a, b);
	const keys = Object.keys(a);
	return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && same(a[key], b[key]));
}
/** The reader of a node's `@context` through a storage: a context belongs to its type's SmartObject, so it is found from the place a node is read at, as the class is. */
function contextOf(storage) {
	return async (address) => storage.get(storage.location(address));
}
function idOf(object) {
	const id = object.model["@id"];
	if (typeof id !== "string" || id === "") throw new Error(`a SmartObject is stored at its @id, and this ${object.constructor.name} names none`);
	return id;
}
function typeOfClass(object) {
	return Object.hasOwn(object.constructor, "type") ? object.constructor.type : void 0;
}
/**
* Refuses, naming the node at `location`, a type that is no term of the vocabulary named; any type passes where none is
* named. A type pinned to a ref counts as the term it names unpinned, and a term may lie in a folder of the vocabulary's
* workbench, each segment a term. Whoever keeps SmartObjects outside a Persistence refuses a type exactly as
* {@link Persistence.restore} does by calling it.
*/
function termOf(type, vocabulary, location) {
	if (vocabulary === void 0) return;
	const unpinned = OFieldIri.unpinned(type);
	if (unpinned.startsWith(vocabulary) && unpinned.slice(vocabulary.length).split("/").every(isTerm)) return;
	throw new Error(`${location} names the type ${type}, no term of ${vocabulary}`);
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeInstaller.ts
/**
* Purpose: put what a start lacks into this host's seedbank, the seed holding
* no installer of its own.
*
* Intention: fetches the installer its model names — Core's, as
* {@link NodeInstaller.core} — at its latest release, as
* {@link Releases} picks it, with git and the credentials git holds, and runs
* it under `node` from the PATH — under Deno, Deno itself; {@link NodeKernel}
* asks it to install and to follow descriptors. Node's API, which Deno and Bun implement too.
*/
var NodeInstaller = class NodeInstaller extends TypedSmartObject {
	/** Core's installer, the one the seed fills the stores through. */
	static core = new NodeInstaller({
		repository: "https://github.com/metatrom-ag/Core",
		installation: "0field://metatrom-ag/Core/habitats/node/installing/Installation",
		program: "habitats/node/installing/Installation.ts",
		lowSpeedTime: 60,
		timeout: 600
	});
	/**
	* Installs what the 0field IRIs name into this host's stores, then follows the descriptors `followed` answers once
	* they are installed, installing what those use: the installer's latest release, cloned shallow into a temporary
	* folder removed afterwards, run under `node` from the PATH — Deno's own runtime under Deno — once with the IRIs and
	* once more with the descriptors `followed` answers, where it answers any, speaking on standard error; refused,
	* naming why, where git lists or clones nothing, the repository names no release, `node` does not start, or the
	* installer fails; and refused, naming what it waited for, where git moves less than a kilobyte a second over HTTP(S)
	* for `lowSpeedTime` seconds while it lists or clones, or a run of the installer takes longer than `timeout`
	* seconds, the installer then killed.
	*/
	install(iris, followed) {
		const { execFileSync, spawnSync } = process.getBuiltinModule("node:child_process");
		const { mkdtempSync, rmSync, writeFileSync } = process.getBuiltinModule("node:fs");
		const { tmpdir } = process.getBuiltinModule("node:os");
		const { repository, installation, program, lowSpeedTime, timeout } = this.model;
		const lacking = `the stores lack ${iris.join(", ")}`;
		const environment = {
			...process.env,
			GIT_TERMINAL_PROMPT: "0",
			GIT_HTTP_LOW_SPEED_LIMIT: "1000",
			GIT_HTTP_LOW_SPEED_TIME: `${lowSpeedTime}`
		};
		const git = (args) => execFileSync("git", args, {
			encoding: "utf8",
			env: environment,
			stdio: [
				"ignore",
				"pipe",
				"pipe"
			]
		});
		let listed;
		try {
			listed = git([
				"ls-remote",
				"--tags",
				"--refs",
				repository
			]);
		} catch (cause) {
			throw new Error(`${lacking}, and git could not list the releases of ${repository}; where GitHub refused its credentials, \`gh auth login\` gives git some`, { cause });
		}
		const tag = new Releases(listed.split("\n").flatMap((line) => /\trefs\/tags\/(.+)$/.exec(line)?.[1] ?? [])).latest;
		if (tag === void 0) throw new Error(`${lacking}, and ${repository} names no release to fill them with`);
		console.error(`${lacking}, so the installer of ${repository} at ${tag} fills them; that takes about a minute`);
		const folder = mkdtempSync(`${tmpdir()}/0field-fill-`);
		try {
			try {
				git([
					"clone",
					"--quiet",
					"--depth",
					"1",
					"--branch",
					tag,
					repository,
					`${folder}/installer`
				]);
			} catch (cause) {
				throw new Error(`${lacking}, and git could not clone ${repository} at ${tag}`, { cause });
			}
			const run = (model) => {
				writeFileSync(`${folder}/fill.json`, JSON.stringify({
					"@type": installation,
					...model
				}));
				const ran = spawnSync("node", [`${folder}/installer/${program}`, `${folder}/fill.json`], {
					stdio: [
						"ignore",
						2,
						2
					],
					timeout: timeout * 1e3,
					killSignal: "SIGKILL"
				});
				if (ran.error?.code === "ETIMEDOUT") throw new Error(`${lacking}, and the installer of ${repository} at ${tag} ran longer than the ${timeout} seconds it may and was killed, having filled them only as far as it says above`, { cause: ran.error });
				if (ran.error !== void 0) throw new Error(`${lacking}, and node could not be started to fill them: ${ran.error.message}`, { cause: ran.error });
				if (ran.status !== 0) throw new Error(`${lacking}, and the installer of ${repository} at ${tag} exits ${ran.status}, having filled them only as far as it says above`);
			};
			run({ install: iris });
			const descriptors = followed();
			if (descriptors.length > 0) run({ descriptors });
		} finally {
			rmSync(folder, {
				recursive: true,
				force: true
			});
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/SeedbankFill.ts
/**
* Purpose: one fill of the seedbank lays out every release an address
* needs and no store holds, before that address is read.
*
* Intention: made by {@link NodeKernel}'s `fill`, which says what it
* fills. It asks {@link NodeInstaller.core} for what lacks, following the
* descriptors the stores hold; it finds trees through a
* {@link NodeOFieldHook}, reads the model through the kernel's
* {@link ReadOnlyNodeStorage} — a `@type` written as a term through
* {@link JsonLd}, its `@context` read through that storage as
* Persistence reads it — counts what a
* {@link BuiltWorkbench} carries as held, and leaves to the
* {@link Workbench} holding the model the refs of its own repository.
* The path a descriptor names within its workbench, and that workbench's
* folder, are read here for {@link NodeKernel}'s walk too.
*/
var SeedbankFill = class {
	#address;
	#anchor;
	#storage;
	#module;
	#beside;
	#holder;
	#oField = new NodeOFieldHook({});
	#lacking = /* @__PURE__ */ new Set();
	#named = [];
	#read = /* @__PURE__ */ new Set();
	/** A fill of what the address needs, its 0field IRIs found from the anchor and its model read through the storage. */
	constructor(address, anchor, storage) {
		this.#address = address;
		this.#anchor = anchor;
		this.#storage = storage;
		this.#module = address.startsWith("file:") && descriptorBeside(address) !== void 0 ? ReadOnlyNodeFolder.fromUrl(address) : void 0;
		this.#beside = this.#module?.parent?.file(descriptorBeside(this.#module.name));
	}
	/** Fills the stores as {@link NodeKernel}'s `fill` promises, for the address it was made with. */
	async layOut() {
		this.#take(this.#address);
		this.#named.forEach((each) => this.#reach(each));
		this.#install();
		let node;
		let text = "";
		let location = "";
		if (this.#module === void 0) {
			const storage = this.#storage;
			location = storage.location(this.#address);
			if (!await storage.has(location)) return;
			this.#holder = Workbench.above(location.startsWith("file:") ? ReadOnlyNodeFolder.fromUrl(location).parent : this.#oField.find(location, this.#anchor));
			try {
				text = await storage.get(location);
				node = JSON.parse(text);
			} catch {
				return;
			}
		}
		if (typeof node === "object" && node !== null && !Array.isArray(node)) {
			const { "@id": _id, "@context": context, "@type": type, ...rest } = node;
			[context, type].flat().forEach((each) => this.#take(each));
			this.#reference(rest, 0);
		}
		this.#named.forEach((each) => this.#reach(each));
		if (this.#module?.parent !== void 0 && this.#beside !== void 0) {
			const folder = this.#module.parent;
			this.#follow(this.#beside, workbenchOf(folder) ?? folder);
		}
		this.#install();
		const type = node?.["@type"];
		if (typeof type !== "string" || type.includes(":")) return;
		try {
			const read = await new JsonLd().read(text, location, contextOf(this.#storage));
			this.#take(read.type);
		} catch {
			return;
		}
		this.#named.forEach((each) => this.#reach(each));
		this.#install();
	}
	#find(iri) {
		try {
			return this.#oField.find(iri, this.#anchor);
		} catch {
			return null;
		}
	}
	#take(value) {
		const iri = typeof value === "string" ? OFieldIri.of(value) : void 0;
		const ref = iri?.model.ref;
		if (iri !== void 0 && iri.model.namespace !== "npm" && (ref === void 0 || ref === "latest" || OFieldIri.isPinned(ref))) this.#named.push(iri);
	}
	#reference(value, depth) {
		if (depth > JsonLd.depth) return;
		if (Array.isArray(value)) value.forEach((each) => this.#reference(each, depth + 1));
		else if (typeof value === "object" && value !== null) {
			const { "@id": id, ...rest } = value;
			const link = typeof id === "string" ? OFieldIri.of(id) : void 0;
			if (link?.model.ref === void 0 || this.#holder?.names(`${link.model.namespace}/${link.model.name}`) !== true) this.#take(id);
			Object.values(rest).forEach((each) => this.#reference(each, depth + 1));
		}
	}
	#follow(descriptor, tree) {
		if (this.#read.has(descriptor.path) || !descriptor.exists) return;
		this.#read.add(descriptor.path);
		const { uses, realizes } = descriptor.readJsonObject();
		for (const related of [uses, realizes].flatMap((list) => Array.isArray(list) ? list : [])) {
			if (typeof related !== "string") continue;
			const iri = OFieldIri.of(related);
			if (iri === void 0) this.#follow(tree.file(within(tree, descriptor, related)), tree);
			else this.#reach(iri);
		}
	}
	#reach(iri) {
		if (iri.model.namespace === "npm" || BuiltWorkbench.of(iri.toString()) !== void 0) return;
		const tree = this.#find(iri.toString());
		if (tree === null) return;
		if (tree === void 0) {
			const { subpath: _subpath, ...release } = iri.model;
			this.#lacking.add(new OFieldIri(release).toString());
		} else this.#follow(tree.file(descriptorOf(iri)), tree);
	}
	#install() {
		if (this.#lacking.size === 0) return;
		NodeInstaller.core.install([...this.#lacking], () => [.../* @__PURE__ */ new Set([...this.#beside?.exists ? [this.#beside.path] : [], ...this.#named.flatMap((iri) => {
			const tree = this.#find(iri.toString());
			const descriptor = tree ? tree.file(descriptorOf(iri)) : void 0;
			return descriptor?.exists ? [descriptor.path] : [];
		})])]);
		this.#lacking.clear();
	}
};
function within(tree, descriptor, related) {
	const refused = (cause) => new Error(`${descriptor.path} names ${related}, which is no path within ${tree.path}`, { cause });
	let path;
	try {
		path = ReadOnlyNodeFolder.fromUrl(new URL(related, ReadOnlyNodeFolder.urlOf(descriptor)).href).path;
	} catch (cause) {
		throw refused(cause);
	}
	if (!path.startsWith(`${tree.path}/`)) throw refused();
	return path.slice(tree.path.length + 1);
}
function workbenchOf(folder) {
	return [folder, ...folder.ancestors].find((entry) => isFolder(entry) && entry.file("workbench.jsonld").exists);
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/loading/NodeKernel.ts
var __rewriteRelativeImportExtension$1 = function(path, preserveJsx) {
	if (typeof path === "string" && /^\.\.?\//.test(path)) return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
		return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
	});
	return path;
};
/**
* Purpose: make loading work in Node.
*
* Intention: realizes {@link Manu} over Node's module API, which Deno
* realizes too from 2.8, carrying its {@link ModuleHookChain} there: the
* {@link NodeReleaseHook}, {@link RunningOFieldHook}, {@link NodeOFieldHook} and
* {@link NodeNpmHook}.
* Its storage, which a Persistence reads, is a {@link ReadOnlyNodeStorage};
* what an address needs and no store holds it fills through a
* {@link SeedbankFill}; it answers a type of a workbench a build registered from that
* {@link BuiltWorkbench}; it describes what it loads through
* {@link Descriptor} and {@link SmartObject.described}. Its model names the
* 0field it loads for.
*/
var NodeKernel = class NodeKernel extends TypedSmartObject {
	static #registered = false;
	hooks = new ModuleHookChain();
	/** The export conditions this habitat resolves npm packages under. */
	conditions = ["node"];
	/** Whether this habitat loads a `file:` URL it resolves itself by its real path, every link on the way followed. */
	realPaths = true;
	/**
	* Registers the chain with `module.registerHooks`, once per process, after adding this kernel's hooks to it, then
	* describes what builds carry ({@link NodeKernel.describeBuilds}), refused as that refuses. A request no hook answers
	* goes to the environment's own resolution, but one in a scheme a hook names, which the chain refuses
	* ({@link ModuleHookChain.resolveImport}).
	*/
	async start() {
		if (NodeKernel.#registered) throw new Error("Node's module hooks register once per process");
		const { registerHooks } = process.getBuiltinModule("node:module");
		if (typeof registerHooks !== "function") throw new Error("this runtime lacks module.registerHooks: Node needs 23.5, Deno 2.8");
		NodeKernel.#registered = true;
		this.addHooks();
		const hooks = this.hooks;
		registerHooks({
			resolve: (specifier, context, next) => {
				const url = hooks.resolveImport(specifier, context.parentURL);
				if (url !== void 0) {
					hooks.observe(url);
					return {
						url,
						shortCircuit: true
					};
				}
				const resolved = next(specifier, context);
				hooks.observe(resolved.url);
				return resolved;
			},
			load: (url, context, next) => {
				const module = hooks.load(url);
				return module === void 0 ? next(url, context) : {
					...module,
					shortCircuit: true
				};
			}
		});
		await this.describeBuilds();
	}
	/**
	* Ends the start of a kernel of Node, Deno or Bun: describes the running 0field's own classes
	* ({@link NodeKernel.describeOwn}), refused as that refuses, then describes each copy a build registers
	* ({@link BuiltWorkbench.describeWith}) — those registered before, and each registered later as it registers. A copy
	* is walked from its own texts and classes, every class it lists with its closure as {@link NodeKernel.classOf} walks
	* one, a relation naming that copy ({@link BuiltWorkbench.answers}) reaching its own class, never the one
	* {@link BuiltWorkbench.of} answers, and one naming another version of its workbench, or a range that version falls
	* outside, resolved as it is without the copy; a relation the copy's build binds reaches the class it inlines from
	* another tree, checked from the descriptor it carries and described as that class binds
	* ({@link BuiltWorkbench.describeInlined}), and one its build dropped is passed over. Refused, naming the build and the
	* listed descriptor, where a listed descriptor is missing, a listed class is no SmartObject class, or the walk is
	* refused, the reason kept as the cause.
	*/
	async describeBuilds() {
		await this.describeOwn();
		BuiltWorkbench.describeWith((copy) => this.#describeListed(copy, `the build carrying ${copy.model["@id"]}`, copy), this.model.oField);
	}
	async #describeListed(built, from, copy) {
		const id = built.model["@id"];
		const workbench = built.files.get("workbench.jsonld");
		if (workbench === void 0) throw new Error(`${from}, carries no workbench.jsonld of ${id}`);
		const model = `${id}/workbench.jsonld`;
		const listed = Workbench.descriptorPaths(object(parsed(() => unmarked(workbench), `${model} is refused: it is no JSON`), `${model} is refused: it is no JSON object`).classes, `${from}, lists the classes of ${id} as anything but descriptor paths`);
		const visited = /* @__PURE__ */ new Set();
		for (const path of listed) {
			const at = `${id}/${path}`;
			const text = built.files.get(path);
			if (text === void 0) throw new Error(`${from}, lists ${path}, and carries no descriptor at ${at}`);
			const subpath = path.slice(0, -18);
			const carried = built.classes.get(subpath);
			if (!TypedSmartObject.isClass(carried)) throw new Error(`${from}, lists ${path}, and carries ${subpath} as no SmartObject class`);
			try {
				await this.#describe(carried, at, text, visited, copy);
			} catch (cause) {
				throw new Error(`${from}: describing ${at} and what it reaches is refused`, { cause });
			}
		}
	}
	/**
	* Describes the running 0field's own classes where it runs from source: the workbench above its file lists a
	* descriptor whose module — its `module`, else `<Class>.ts` beside it — is that file. That is told by each listed
	* descriptor's module alone, one that is missing passed over; a descriptor that is no JSON object, or whose `module`
	* is no text, is refused, naming it, as whether it describes that file cannot be determined, the reason kept as the
	* cause. Where it runs from source, each descriptor that workbench
	* lists is walked descriptor first, as {@link NodeKernel.classOf} walks a class, and refused as it refuses, a missing
	* one among them. A 0field a build or a release carries lists none naming it, and nothing is described from that
	* tree. One whose own build registered its workbench as running from its URL ({@link BuiltWorkbench.ofRunning})
	* reads no file of the tree around it: each class that registration's `workbench.jsonld` lists is walked from the
	* descriptor and the class its build carries, as {@link NodeKernel.classOf} walks a built class — a relation within
	* the build read from it, one naming another workbench resolved as any relation is —, and refused as it refuses,
	* naming the build it came from, a descriptor it lacks among them.
	*/
	async describeOwn() {
		const running = this.model.oField;
		const built = BuiltWorkbench.ofRunning(running);
		if (built !== void 0) return this.#describeListed(built, `the 0field's own build, running from ${running}`);
		if (!running.startsWith("file:")) return;
		const folder = ReadOnlyNodeFolder.fromUrl(running).parent;
		const root = folder === void 0 ? void 0 : workbenchOf(folder);
		if (root === void 0) return;
		const workbench = root.file("workbench.jsonld");
		const listed = Workbench.descriptorPaths(workbench.readJsonObject().classes, `${workbench.path} lists its classes as anything but descriptor paths`);
		const at = (path) => new URL(path, ReadOnlyNodeFolder.urlOf(workbench)).href;
		if (!listed.some((path) => {
			const text = this.#text(at(path));
			if (text === void 0) return false;
			let module;
			try {
				module = Descriptor.moduleOf(text, at(path));
			} catch (cause) {
				throw new Error(`${at(path)} is refused: whether it describes the running ${running} cannot be determined, its module unreadable`, { cause });
			}
			return new URL(NodeKernel.#modulePath(at(path), module), at(path)).href === running;
		})) return;
		const visited = /* @__PURE__ */ new Set();
		for (const path of listed) {
			const text = this.#text(at(path));
			if (text === void 0) throw new Error(`${workbench.path} lists ${path}, and no descriptor is at ${at(path)}`);
			const descriptor = Descriptor.read(text, at(path));
			await this.#describe(await NodeKernel.#classAt(this.#moduleOf(at(path), descriptor.model.module), at(path)), at(path), descriptor, visited);
		}
	}
	/**
	* Adds this kernel's hooks to its chain, the oField hook as its {@link NodeKernel.realPaths} say, the npm hook under
	* its {@link NodeKernel.conditions}.
	*/
	addHooks() {
		this.hooks.use(new NodeReleaseHook({ running: this.model.oField }));
		this.hooks.use(new RunningOFieldHook({ running: this.model.oField }));
		this.hooks.use(new NodeOFieldHook({ realPaths: this.realPaths }));
		this.hooks.use(new NodeNpmHook({ conditions: this.conditions }));
	}
	/**
	* The one program a process is started with: the URL of the file the runtime was started with, and the words after it
	* as the runtime received them; refused where it was started with no file.
	*/
	get started() {
		this.#started ??= new Program({
			address: this.main,
			words: process.argv.slice(2)
		});
		return [this.#started];
	}
	#started;
	/** Refused: a process shows a SmartObject nowhere. */
	attach(_smartObject, where) {
		throw new Error(`this habitat shows no SmartObject, at ${where} or elsewhere`);
	}
	/** The URL of the file the runtime was started with. */
	get main() {
		const file = process.argv[1];
		if (file === void 0) throw new Error("the runtime was started with no file");
		return process.getBuiltinModule("node:url").pathToFileURL(file).href;
	}
	anchor(place) {
		return place === void 0 ? this.main : `${ReadOnlyNodeFolder.urlOf(ReadOnlyNodeFolder.native(place))}/.started`;
	}
	storage(place) {
		return new ReadOnlyNodeStorage({ main: this.anchor(place) });
	}
	/**
	* The class of the module a type IRI names, as the place resolves it — its default export, else the export named as
	* its type — or, where a build registered the workbench it names, the class that build carries, from any place,
	* refused, naming the type, where it carries none — walked as that one class's closure, whether or not the copy
	* carrying it is described as a whole ({@link BuiltWorkbench.ready}): a listed sister class that is refused, or
	* a listed descriptor the build lacks, leaves it answered, and a carried class whose own descriptor the build lacks is
	* answered as one with no descriptor. Returned once it, and every class its descriptor reaches through
	* its `extends` and `uses`, is described ({@link SmartObject.described}), each relation read from the module that
	* names it, a build's carried text before any store; a class with no descriptor beside its module is described with
	* nothing, and a module a `uses` names with no descriptor beside it — a contract its types come from — is passed over,
	* unimported. Refused, naming the descriptor, where a descriptor it reads is refused ({@link Descriptor.read}) or
	* names a relation no descriptor answers — a descriptor that is missing, or a base whose module has none —, where
	* its module does not load or exports no SmartObject class of its name, and
	* where a class is described already with other methods. A module that awaits this at its top level, for a type
	* whose closure names that module, is never answered in Node 24.22.2, Bun 1.4.4 and Deno 2.9.8, that module imported
	* through this kernel: each waits on the module's own evaluation, Node ending with code 13 a process that waits on
	* nothing else. Overlapping explicit imports through this kernel of the same resolved module URL share one running
	* import promise. In Deno 2.9.8, reaching a module still in its top-level await can fail where another module's
	* top-level await settles between the imports, its evaluation begun outside this kernel — the sequence
	* denoland/deno#37259 reproduces — or as the static dependency of a module this kernel imports — denoland/deno#37261's
	* —, refused then, naming its descriptor and module; a module already evaluated, as a finished static import leaves
	* it, is not affected.
	*/
	async classOf(type, place) {
		const built = BuiltWorkbench.of(type);
		if (built !== void 0) {
			const path = OFieldIri.of(type)?.model.subpath ?? "";
			if (!built.classes.has(path)) throw new Error(`the build carrying ${built.model["@id"]} carries no class ${path}: ${type}`);
			const carried = built.classes.get(path);
			const at = `${type}.descriptor.jsonld`;
			const text = this.#text(at);
			if (text === void 0) return carried;
			if (!TypedSmartObject.isClass(carried)) throw new Error(`${at} describes ${path}, which the build carrying ${built.model["@id"]} carries as no SmartObject class`);
			await this.#describe(carried, at, text, /* @__PURE__ */ new Set(), built);
			return carried;
		}
		const url = this.hooks.moduleOf(type, this.anchor(place));
		if ([...new URL(url).pathname.matchAll(/\/dependencies\/[^/]+\/[^/]+\/(?=(.*))/g)].some(([, ref]) => OFieldIri.isDataRef(ref))) throw new Error(`no class is loaded from a data ref: ${type}`);
		const at = descriptorBeside(url);
		const text = at === void 0 ? void 0 : this.#text(at);
		if (at === void 0 || text === void 0) {
			const module = await NodeKernel.#imported(url);
			return module.default !== void 0 ? module.default : module[NodeKernel.#nameOf(url)];
		}
		const found = await NodeKernel.#classAt(url, at);
		await this.#describe(found, at, text, /* @__PURE__ */ new Set());
		return found;
	}
	async #describe(type, at, read, visited, copy) {
		if (visited.has(at)) return;
		visited.add(at);
		let descriptor;
		if (typeof type === "function") {
			descriptor = typeof read === "string" ? Descriptor.read(read, at) : read;
			TypedSmartObject.described(type, descriptor, at);
		} else try {
			descriptor = typeof read === "string" ? Descriptor.read(read, at) : read;
			copy.describeInlined(type.inlined, descriptor, at);
		} catch (error) {
			copy.refuseInlined(type.inlined, error);
			throw error;
		}
		const npm = (each) => OFieldIri.of(each)?.model.namespace === "npm";
		const { base, uses } = descriptor.model;
		const relations = [...base === void 0 || npm(base) ? [] : [{
			related: base,
			use: false
		}], ...uses.filter((each) => !npm(each)).map((related) => ({
			related,
			use: true
		}))];
		for (const { related, use } of relations) {
			const next = await this.#locate(related, at, use, copy);
			if (next !== void 0) await this.#describe(next.type, next.at, next.read, visited, copy);
		}
	}
	async #locate(related, from, use, copy) {
		const bound = copy?.bindingOf(from, related);
		if (bound === null) {
			if (!use) throw new Error(`${from} names ${related} as its base, which its build marks dropped: only a use drops out`);
			return;
		}
		if (bound !== void 0) return {
			type: { inlined: bound.iri },
			at: `${bound.iri}.descriptor.jsonld`,
			read: bound.text
		};
		const lacking = (at) => /* @__PURE__ */ new Error(`${from} names ${related}, and no descriptor is at ${at}`);
		const undescribed = use && descriptorBeside(related) !== void 0;
		if (OFieldIri.of(related) === void 0 && from.startsWith("file:")) {
			const named = this.#within(from, related);
			const at = descriptorBeside(named) ?? named;
			const text = this.#text(at);
			if (text === void 0) {
				if (undescribed) return void 0;
				throw lacking(at);
			}
			const read = Descriptor.read(text, at);
			return {
				type: await NodeKernel.#classAt(this.#moduleOf(at, read.model.module), at),
				at,
				read
			};
		}
		const target = OFieldIri.of(related) ?? NodeKernel.#withinBuild(OFieldIri.of(from), from, related);
		const stem = entryOf(target).replace(/\.descriptor\.jsonld$|\.[jt]sx?$/, "");
		const type = new OFieldIri({
			...target.model,
			subpath: stem
		}).toString();
		const built = copy?.answers(type) ? copy : BuiltWorkbench.of(type);
		if (built !== void 0) {
			const at = `${type}.descriptor.jsonld`;
			const text = this.#text(at);
			if (text === void 0) {
				if (undescribed) return void 0;
				throw lacking(at);
			}
			const carried = built.classes.get(stem);
			if (!TypedSmartObject.isClass(carried)) throw new Error(`${from} names ${related}, and the build carrying ${built.model["@id"]} carries no SmartObject class ${stem}`);
			return {
				type: carried,
				at,
				read: text
			};
		}
		let url;
		try {
			url = this.hooks.moduleOf(type, from.startsWith("file:") ? from : this.anchor());
		} catch (cause) {
			throw new Error(`${from} names ${related}, which resolves to no module`, { cause });
		}
		const at = descriptorBeside(url);
		if (at === void 0) throw new Error(`${from} names ${related}, which resolves to ${url}, no module a descriptor stands beside`);
		const text = this.#text(at);
		if (text === void 0) {
			if (undescribed) return void 0;
			throw lacking(at);
		}
		return {
			type: await NodeKernel.#classAt(url, at),
			at,
			read: text
		};
	}
	#within(from, related) {
		NodeKernel.#relative(from, related);
		const resolved = new URL(related, from);
		if (resolved.search !== "" || resolved.hash !== "") throw new Error(`${from} names ${related}, whose query or fragment names no file`);
		const folder = ReadOnlyNodeFolder.fromUrl(new URL("./", from).href);
		const tree = workbenchOf(folder) ?? folder;
		return ReadOnlyNodeFolder.urlOf(tree.file(within(tree, folder.file(decodeURIComponent(new URL(from).pathname.split("/").pop())), related)));
	}
	#moduleOf(at, module) {
		return this.#within(at, NodeKernel.#modulePath(at, module));
	}
	static #modulePath(at, module) {
		return module ?? `./${NodeKernel.#nameOf(at)}.ts`;
	}
	static #withinBuild(base, from, related) {
		const { subpath: _subpath, ...workbench } = base.model;
		const refused = () => /* @__PURE__ */ new Error(`${from} names ${related}, which is no path within ${new OFieldIri(workbench)}`);
		NodeKernel.#relative(from, related);
		if (/[?#]/.test(related)) throw refused();
		const target = base.resolve(related);
		const { namespace, name, ref, source } = target.model;
		if (namespace !== base.model.namespace || name !== base.model.name || ref !== base.model.ref || source !== base.model.source || !target.model.subpath) throw refused();
		return target;
	}
	static #relative(from, related) {
		const read = related.replace(/^[\u0000-\u0020]+/, "").replace(/[\t\n\r]/g, "");
		if (/^[/\\]/.test(read) || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(read)) throw new Error(`${from} names ${related}, which is no path relative to it`);
	}
	#text(at) {
		const storage = this.storage();
		const location = storage.location(at);
		return storage.hasSync(location) ? storage.getSync(location) : void 0;
	}
	static async #classAt(url, at) {
		let module;
		try {
			module = await NodeKernel.#imported(url);
		} catch (cause) {
			throw new Error(`${at} describes ${url}, which does not load`, { cause });
		}
		const name = NodeKernel.#nameOf(at);
		let found;
		try {
			found = module.default !== void 0 ? module.default : module[name];
		} catch (cause) {
			throw new Error(`${at} describes ${url}, whose exports are not initialized yet`, { cause });
		}
		if (!TypedSmartObject.isClass(found)) throw new Error(`${at} describes ${url}, which exports no SmartObject class ${name}, by default or by that name`);
		return found;
	}
	static #importing = /* @__PURE__ */ new Map();
	static #imported(url) {
		const running = NodeKernel.#importing.get(url);
		if (running !== void 0) return running;
		const imported = import(__rewriteRelativeImportExtension$1(url));
		NodeKernel.#importing.set(url, imported);
		const settled = () => void NodeKernel.#importing.delete(url);
		imported.then(settled, settled);
		return imported;
	}
	static #nameOf(path) {
		return (path.split(/[/:]/).pop() ?? "").replace(/\.descriptor\.jsonld$|\.[jt]sx?$/, "");
	}
	/**
	* Fills, through a {@link SeedbankFill}, first the release the address names by a 0field IRI where no store or
	* working tree holds it, with all it uses, so the address locates; then every release the model at the address names by a 0field IRI
	* and no store or working tree holds — its `@context`, its `@type`, a term its `@context` defines read through it once
	* that is laid out, and each `{"@id"}` it references — and every
	* release those use, as the `uses` and `realizes` of the descriptors the stores hold say, all the way down; a plain
	* string is data and fills nothing, and its own `@id`, an npm package, a branch and a data ref — what no installer
	* installs, a release being what it installs — are left to restoring, as is a `{"@id"}` naming a ref of the repository that
	* holds the model — by the `@id` of its `workbench.jsonld`, else by its `origin` — which git reads there. Where the address is a module's `file:` URL,
	* it fills, the same way, what the descriptor beside that module uses and realizes, a relative path read within the
	* folder of the nearest `workbench.jsonld` above it, or its own folder where none is. Nothing
	* where each is held, or where no model or descriptor is there; refused, naming the file, where a descriptor it reads
	* is no JSON object. What a build registered through {@link BuiltWorkbench.use} counts as held, and so does the tree a
	* program mounted through `MountedWorkbench.use`, which the {@link NodeOFieldHook} finds for an IRI naming it with no
	* ref.
	*/
	async fill(address) {
		return new SeedbankFill(address, this.anchor(), this.storage()).layOut();
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/bun/BunKernel.ts
/**
* Purpose: make loading work in Bun.
*
* Intention: realizes {@link Manu} as the {@link NodeKernel}, its
* storage, words and hooks Node's, its npm conditions Bun's — but carries
* its {@link ModuleHookChain} in Bun's runtime plugins, since Bun has no
* `module.registerHooks`.
*/
var BunKernel = class BunKernel extends NodeKernel {
	static #registered = false;
	static #running = "running/0field.js";
	static #source = /\.(m?[jt]s|[jt]sx)$/;
	#namespace = "0field";
	#schemes = /* @__PURE__ */ new Set();
	hooks;
	conditions = ["bun", "node"];
	constructor(model) {
		super(model);
		const kernel = this;
		this.hooks = new class extends ModuleHookChain {
			use(hook) {
				super.use(hook);
				for (const scheme of hook.schemes ?? []) kernel.#listen(scheme);
			}
		}();
	}
	/**
	* Carries the chain in Bun's runtime plugins, once per process, after adding the hooks the NodeKernel adds. Bun
	* reads `0field:…` as the namespace `0field`, and runs a plugin only for namespaces it was told of — so each scheme a
	* hook names gets a plugin of its own, also when the hook arrives after the start. A hook's `file:` URL is loaded by
	* Bun itself; any other URL lives in this kernel's namespace, where only the hooks load it. Bun's `onLoad` cannot
	* pass a request on, so a hook that only observes is asked through {@link ModuleHookChain.observe}. A stored npm
	* package's bare imports reach no runtime plugin, so
	* its files are loaded rewritten, each specifier the hooks resolve replaced by what they resolve it to. Bun keeps a
	* file's imports as resolved in its transpiler cache, across processes, so a carried release resolves to a name that
	* is the same in each of them, and loading that name re-exports the release the process runs. Bun keys that cache by
	* a file's text, so each source file is loaded with where the hooks resolve its imports written below it: a process
	* whose stores or repository resolve them elsewhere reads the file afresh. Then it describes what builds carry
	* ({@link NodeKernel.describeBuilds}), refused as that refuses.
	*/
	async start() {
		if (BunKernel.#registered) throw new Error("Bun's runtime plugin registers once per process");
		this.addHooks();
		BunKernel.#registered = true;
		Bun.plugin({
			name: this.#namespace,
			setup: (build) => {
				build.onResolve({ filter: /.*/ }, ({ path, importer }) => this.#uncached(this.#resolve(path, importer)));
				build.onLoad({
					filter: /.*/,
					namespace: this.#namespace
				}, ({ path }) => {
					if (path === BunKernel.#running) return {
						contents: `export * from ${JSON.stringify(this.model.oField)}`,
						loader: "js"
					};
					const module = this.hooks.load(path);
					if (module === void 0) throw new Error(`no module hook loads ${path}`);
					return {
						contents: module.source,
						loader: module.format === "json" ? "json" : "js"
					};
				});
				const stored = NodeNpmHook.stored.source.replaceAll("\\/", "[\\\\/]");
				build.onLoad({ filter: new RegExp(`${stored}.*\\.m?js$`) }, ({ path }) => this.#rewrite(path));
				build.onLoad({ filter: BunKernel.#source }, ({ path }) => this.#keyed(path));
			}
		});
		for (const scheme of this.#schemes) this.#register(scheme);
		await this.describeBuilds();
	}
	get main() {
		return Bun.pathToFileURL(Bun.main).href;
	}
	async #rewrite(path) {
		const loaded = this.hooks.load(Bun.pathToFileURL(path).href);
		let refused;
		const built = await Bun.build({
			entrypoints: [path],
			target: "bun",
			format: "esm",
			plugins: [{
				name: `${this.#namespace}:rewrite`,
				setup: (build) => {
					if (loaded !== void 0) build.onLoad({ filter: /.*/ }, ({ path: built }) => built === path ? {
						contents: loaded.source,
						loader: "js"
					} : void 0);
					build.onResolve({ filter: /.*/ }, ({ path: specifier, importer, kind }) => {
						if (kind === "entry-point-build") return void 0;
						try {
							return {
								path: this.#resolve(specifier, importer)?.path ?? specifier,
								external: true
							};
						} catch (error) {
							refused ??= error;
							return {
								path: specifier,
								external: true
							};
						}
					});
				}
			}]
		});
		if (refused !== void 0) throw refused;
		if (!built.success) throw new AggregateError(built.logs, `${path} does not build`);
		return {
			contents: await built.outputs[0].text(),
			loader: "js"
		};
	}
	async #keyed(path) {
		const source = await Bun.file(path).text();
		const extension = path.slice(path.lastIndexOf(".") + 1);
		const loader = extension === "tsx" || extension === "jsx" ? extension : extension.endsWith("ts") ? "ts" : "js";
		const importer = BunKernel.#url(path);
		const resolved = new Bun.Transpiler({ loader }).scanImports(source).flatMap(({ path: specifier }) => {
			try {
				const url = this.hooks.resolve(BunKernel.#url(specifier), importer);
				return url === void 0 ? [] : [`${specifier} ${url}`];
			} catch {
				return [];
			}
		});
		return {
			contents: resolved.length === 0 ? source : `${source}\n// resolved: ${resolved.join(", ")}\n`,
			loader
		};
	}
	#listen(scheme) {
		if (this.#schemes.has(scheme)) return;
		this.#schemes.add(scheme);
		if (BunKernel.#registered) this.#register(scheme);
	}
	#register(scheme) {
		Bun.plugin({
			name: `${this.#namespace}:${scheme}`,
			setup: (build) => {
				build.onResolve({
					filter: /.*/,
					namespace: scheme
				}, ({ path, importer }) => this.#uncached(this.#resolve(`${scheme}:${path}`, importer)));
			}
		});
	}
	#uncached(resolved) {
		if (resolved === void 0 || resolved.namespace !== void 0 || resolved.path !== Bun.fileURLToPath(this.model.oField)) return resolved;
		return {
			path: BunKernel.#running,
			namespace: this.#namespace
		};
	}
	#resolve(specifier, importer) {
		const parentURL = !importer ? void 0 : BunKernel.#url(importer);
		const requested = BunKernel.#url(specifier);
		const url = this.hooks.resolveImport(requested, parentURL);
		if (url !== void 0) {
			this.#observe(url);
			return url.startsWith("file:") ? { path: Bun.fileURLToPath(url) } : {
				path: url,
				namespace: this.#namespace
			};
		}
		const native = BunKernel.#native(requested, parentURL);
		if (native !== void 0) this.#observe(native);
	}
	static #url(path) {
		return process.getBuiltinModule("node:path").isAbsolute(path) ? ReadOnlyNodeFolder.urlOf(ReadOnlyNodeFolder.native(path)) : path;
	}
	#observe(url) {
		queueMicrotask(() => this.hooks.observe(url));
	}
	static #native(specifier, parentURL) {
		if (specifier.startsWith("file:")) return specifier;
		if (!/^\.{0,2}\//.test(specifier) || !parentURL?.startsWith("file:")) return void 0;
		return new URL(specifier, parentURL).href;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/deno/DenoKernel.ts
/**
* Purpose: load SmartObjects in the Deno habitat.
*
* Intention: realizes {@link Manu} by extending {@link NodeKernel},
* since Deno supports Node's module API from 2.8. It differs in the
* `deno` export condition, in `Deno.mainModule` as the starting file,
* because a compiled binary does not name it in `process.argv`, and in
* loading a file by the path it is named by, links kept.
*/
var DenoKernel = class extends NodeKernel {
	conditions = ["deno", "node"];
	realPaths = false;
	get main() {
		return Deno.mainModule;
	}
};
/**
* A {@link View} typed with its object's model keys as its own fields, as `SmartObject` is with its own model's, the
* view's own members left out of them as they win at runtime; a view generic over its object extends `View.Class`.
*/
const TypedView = class View extends TypedSmartObject {
	#shown;
	static {
		const above = Object.getPrototypeOf(View.prototype);
		Object.setPrototypeOf(View.prototype, new Proxy(Object.create(above), {
			get: (below, key, receiver) => View.#forwards(below, key, receiver) ? receiver.#shown[key] : Reflect.get(below, key, receiver),
			set: (below, key, value, receiver) => {
				if (View.#awaits(below, key, receiver)) throw new Error(`a ${receiver.constructor.name} shows no SmartObject yet, so its ${String(key)} reaches none`);
				if (!View.#forwards(below, key, receiver)) return Reflect.set(below, key, value, receiver);
				receiver.#shown[key] = value;
				return true;
			}
		}));
	}
	/** The link to the SmartObject it shows, where its model holds one; it restores through whatever restored the view. */
	get object() {
		return this.model.object === void 0 ? void 0 : new Relation(this.model.object, this.type, this);
	}
	/** The SmartObject it shows, in memory; none before it shows one. */
	get smartObject() {
		return this.#shown;
	}
	/**
	* Shows `object`, linking to it where its model names an `@id`; one naming none is held in memory alone, and no link
	* is kept. From now on it hears each change to `object`, and no more to the one it showed before.
	*/
	show(object) {
		const id = object.model["@id"];
		const { object: _, ...model } = this.model;
		if (this.#shown !== void 0) TypedSmartObject.unobserve(this.#shown, this);
		this.#shown = object;
		TypedSmartObject.observe(object, this);
		this.update(Relation.isId(id) ? {
			...model,
			object: { relation: id }
		} : model);
	}
	/** Restores the SmartObject it links to before the restore resolves, so a passed-through method calls it at once, and hears its changes; refused where it is of another class than {@link View.type}. */
	async restored() {
		this.#shown = await this.object?.get();
		if (this.#shown !== void 0) TypedSmartObject.observe(this.#shown, this);
	}
	/** Does nothing, until a view overrides it; called at once with the keys of the shown object's model that changed. */
	changed(keys) {}
	static #awaits(below, key, receiver) {
		if (typeof key !== "string" || key.startsWith("@") || key in below || !(#shown in receiver) || receiver.#shown !== void 0) return false;
		const own = receiver.model;
		return !(typeof own === "object" && own !== null && !Array.isArray(own) && Object.hasOwn(own, key));
	}
	static #forwards(below, key, receiver) {
		if (typeof key !== "string" || key.startsWith("@") || key in below || !(#shown in receiver) || receiver.#shown === void 0) return false;
		const own = receiver.model;
		const shown = receiver.#shown.model;
		const holds = (model) => typeof model === "object" && model !== null && !Array.isArray(model) && Object.hasOwn(model, key);
		return !holds(own) && holds(shown);
	}
	/** The description of the object a view's description shows, the first type argument its `extends` passes; none where it passes no SmartObject. */
	static async shownBy(view) {
		const passed = view.extends?.typeArguments;
		if (passed === void 0) return void 0;
		const type = view.constructor;
		if ("list" in passed) return passed.list.length === 0 ? void 0 : new RelationList(passed, type, view).at(0);
		const first = passed[0];
		return typeof first === "object" && "relation" in first ? new Relation(first, type, view).get() : void 0;
	}
	/** The method a view's description offers under a `name`: its own, or the shown object's it passes through; none where it offers none. */
	static async methodOf(view, name) {
		const member = view.members.find((each) => each.name === name);
		if (member?.kind === "method") return member;
		return (await View.shownBy(view))?.methodOf(name);
	}
	/**
	* A function that calls the method `name` of whichever SmartObject is shown when the function is called, with that
	* object as `this`. A member can declare it before anything is shown: `install = this.pass('install')`. Refused,
	* naming the view's class and `name`, while nothing is shown.
	*/
	pass(name) {
		return ((...args) => {
			const shown = this.#shown;
			if (shown === void 0) throw new Error(`a ${this.constructor.name} shows no SmartObject yet, so its ${String(name)} reaches none`);
			return shown[name].apply(shown, args);
		});
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/json/StringMap.ts
/**
* Purpose: keep a JSON file of names mapped to strings, and answer by name.
*
* Intention: a {@link JsonObject}.
*/
var StringMap = class extends JsonObject {
	/** Reads a file, or takes the names given; refused, naming where it came from, where a value is no string. */
	constructor(source) {
		super(source);
		if (Object.values(this.model).some((value) => typeof value !== "string")) throw new Error(`not every value a string: ${source instanceof Entry ? source.path : JSON.stringify(source)}`);
	}
	/** The string a name maps to; none where it maps none. */
	get(key) {
		return Object.hasOwn(this.model, key) ? this.model[key] : void 0;
	}
	/** Whether a name maps to a string. */
	has(key) {
		return Object.hasOwn(this.model, key);
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/packs/GitPackIndex.ts
/**
* Purpose: a pack index says where in its pack each object it names starts,
* and an index is refused for each fault its suite's table names.
*
* Intention: reads git's pack index of version 2, as gitformat-pack
* describes it, for {@link GitPack}; hands each name out as the
* {@link Cid} its git object id is; hashes with the habitat's
* `crypto.subtle`, and compares and names bytes through `../bytes.ts`.
*
* @see https://git-scm.com/docs/gitformat-pack
*/
var GitPackIndex = class GitPackIndex extends TypedSmartObject {
	#names;
	#offsets;
	#fanout;
	#pack;
	constructor(checksum, names, offsets, fanout, pack) {
		super({ checksum: hex(checksum) });
		this.#names = names;
		this.#offsets = offsets;
		this.#fanout = fanout;
		this.#pack = pack;
	}
	/**
	* The index the bytes of a `.idx` file hold. Refused, naming the fault, where git refuses to open it — no index of
	* version 2, a fanout that falls, a size that fits no index of as many objects, more 64-bit offsets than all but
	* one of its objects take — where `git verify-pack` refuses it — a checksum the bytes do not hash to, names out of
	* git's order or twice, a fanout that does not count them, an offset naming no 64-bit entry the index holds — and,
	* as limits of this reader, an index of version 1, one of a SHA-256 repository, and an offset beyond what a number
	* holds exactly. Each entry's CRC-32 is not checked; every object {@link GitPack} hands out is checked against the address asked for.
	*/
	static async read(bytes) {
		const held = new Uint8Array(bytes);
		const view = new DataView(held.buffer);
		if (held.length < 8 || view.getUint32(0) !== 4285812579) throw new TypeError("the pack index does not start as one of version 2; one of version 1 is a limit of this reader");
		if (view.getUint32(4) !== 2) throw new TypeError(`the pack index is of version ${view.getUint32(4)}, not 2`);
		if (held.length < 1072) throw new TypeError(`the pack index holds ${held.length} bytes, fewer than its fanout and checksums take`);
		const fanout = [];
		for (let at = 0; at < 256; at++) {
			fanout.push(view.getUint32(8 + at * 4));
			if (at > 0 && fanout[at] < fanout[at - 1]) throw new TypeError(`the pack index's fanout falls at ${hex(Uint8Array.of(at))}`);
		}
		const count = fanout[255];
		const large = GitPackIndex.#large(held.length, count, 20, 40);
		if (large === void 0) {
			if (GitPackIndex.#large(held.length, count, 32, 64) !== void 0) throw new TypeError("the pack index is a SHA-256 repository's, whose ids no git-raw address over sha1 names");
			throw new TypeError(`the pack index holds ${held.length} bytes, which fit no index of ${count} objects`);
		}
		const checksum = held.subarray(held.length - 20);
		if (!same$1(new Uint8Array(await crypto.subtle.digest("SHA-1", held.subarray(0, held.length - 20))), checksum)) throw new TypeError("the pack index does not hash to its checksum");
		const names = held.slice(1032, 1032 + count * 20);
		for (let at = 0; at < count; at++) {
			const name = names.subarray(at * 20, at * 20 + 20);
			if (at > 0 && GitPackIndex.#compare(names.subarray(at * 20 - 20, at * 20), name) >= 0) throw new TypeError(`the pack index's name ${at} stands out of git's order or twice`);
			if (at < (name[0] === 0 ? 0 : fanout[name[0] - 1]) || at >= fanout[name[0]]) throw new TypeError(`the pack index's fanout does not count its name ${at}`);
		}
		const small = 1032 + count * 24;
		const wide = small + count * 4;
		const offsets = [];
		for (let at = 0; at < count; at++) {
			const offset = view.getUint32(small + at * 4);
			if ((offset & 2147483648) === 0) {
				offsets.push(offset);
				continue;
			}
			const entry = offset & 2147483647;
			if (entry >= large) throw new TypeError(`the pack index's offset ${at} names the 64-bit entry ${entry} of ${large}`);
			const value = view.getBigUint64(wide + entry * 8);
			if (value > BigInt(Number.MAX_SAFE_INTEGER)) throw new TypeError(`the pack index's offset ${at} is ${value}, beyond what this reader holds exactly`);
			offsets.push(Number(value));
		}
		return new GitPackIndex(checksum.slice(), names, offsets, fanout, held.slice(held.length - 40, held.length - 20));
	}
	/** The objects the index names, as the addresses their ids are, in git's order. */
	get addresses() {
		return this.#offsets.map((_, at) => Cid.of("git-raw", "sha1", this.#names.slice(at * 20, at * 20 + 20)));
	}
	/** Where in the pack the object at an address starts, or `undefined` where the index does not name it. */
	offset(address) {
		if (address.codec !== "git-raw") return void 0;
		const id = address.digest;
		let low = id[0] === 0 ? 0 : this.#fanout[id[0] - 1];
		let high = this.#fanout[id[0]];
		while (low < high) {
			const middle = low + high >>> 1;
			const order = GitPackIndex.#compare(this.#names.subarray(middle * 20, middle * 20 + 20), id);
			if (order === 0) return this.#offsets[middle];
			if (order < 0) low = middle + 1;
			else high = middle;
		}
	}
	/** Every offset the index names, in the order of its names, a frozen copy of its own. */
	get offsets() {
		return Object.freeze([...this.#offsets]);
	}
	/** The checksum of the pack the index was written for, which ends that pack, a copy of its own. */
	get pack() {
		return this.#pack.slice();
	}
	static #large(size, count, id, checksums) {
		const rest = size - (1032 + count * (id + 8) + checksums);
		if (rest < 0 || rest % 8 !== 0 || rest / 8 > Math.max(0, count - 1)) return void 0;
		return rest / 8;
	}
	static #compare(a, b) {
		for (let at = 0; at < 20; at++) if (a[at] !== b[at]) return a[at] - b[at];
		return 0;
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/git/packs/GitPack.ts
/**
* Purpose: an object git keeps in a pack is read from it as git wrote it,
* its deltas applied, and a pack is refused for each fault its suite's
* table names.
*
* Intention: reads git's pack format of version 2 or 3, as gitformat-pack
* describes it, located by its {@link GitPackIndex}; takes and hands out
* each address as a {@link Cid}, and each object as a {@link GitObject}, so
* it is read only where it matches the address asked for; inflates through
* {@link Zlib}, hashes with the habitat's `crypto.subtle`, and
* compares and names bytes through `../bytes.ts`.
*
* @see https://git-scm.com/docs/gitformat-pack
*/
var GitPack = class GitPack extends TypedSmartObject {
	#bytes;
	#index;
	#ends;
	constructor(bytes, index, ends) {
		super({ checksum: hex(bytes.subarray(bytes.length - 20)) });
		this.#bytes = bytes;
		this.#index = index;
		this.#ends = ends;
	}
	/**
	* The pack the bytes of a `.pack` file hold, located by the bytes of its `.idx` file. Refused, naming the fault,
	* where {@link GitPackIndex.read} refuses the index, where git refuses to open the pack — no pack of version 2 or 3,
	* a count of objects other than the index's, a checksum other than the one the index was written for, an offset
	* outside its objects — and where `git verify-pack` refuses it: a checksum the bytes do not hash to, two names at one
	* offset.
	*/
	static async read(pack, index) {
		const bytes = new Uint8Array(pack);
		const located = await GitPackIndex.read(index);
		const view = new DataView(bytes.buffer);
		if (bytes.length < 32 || view.getUint32(0) !== 1346454347) throw new TypeError("the pack does not start with PACK");
		const version = view.getUint32(4);
		if (version !== 2 && version !== 3) throw new TypeError(`the pack is of version ${version}, neither 2 nor 3`);
		const offsets = located.offsets;
		if (view.getUint32(8) !== offsets.length) throw new TypeError(`the pack holds ${view.getUint32(8)} objects, its index names ${offsets.length}`);
		const checksum = bytes.subarray(bytes.length - 20);
		if (!same$1(checksum, located.pack)) throw new TypeError("the pack is not the one its index was written for");
		if (!same$1(new Uint8Array(await crypto.subtle.digest("SHA-1", bytes.subarray(0, bytes.length - 20))), checksum)) throw new TypeError("the pack does not hash to its checksum");
		const sorted = [...offsets].sort((a, b) => a - b);
		const ends = /* @__PURE__ */ new Map();
		sorted.forEach((offset, at) => {
			if (offset < 12 || offset >= bytes.length - 20) throw new TypeError(`the pack index names the offset ${offset}, outside the pack's objects`);
			if (offset === sorted[at - 1]) throw new TypeError(`the pack index names the offset ${offset} twice`);
			ends.set(offset, sorted[at + 1] ?? bytes.length - 20);
		});
		return new GitPack(bytes, located, ends);
	}
	/** The objects the pack holds, as the addresses their ids are, in git's order. */
	get addresses() {
		return this.#index.addresses;
	}
	/**
	* The object at an address, its deltas applied, or `undefined` where the pack does not hold it. Refused, naming the
	* fault, where git refuses to read it — a type git does not write, a size other than its stream gives, a stream that
	* is no zlib stream or whose Adler-32 does not match, a delta's base outside the pack or before its start, a delta
	* that does not fit its base or its own size, or shorter than git's 4 bytes — where `git verify-pack` refuses it —
	* a stream followed by more bytes before the next object, a delta's base that is no object of the pack, deltas whose
	* bases lead back to themselves — and where the object read does not match the address, as an index naming it at
	* another object's offset makes it.
	*/
	async object(address) {
		const start = this.#index.offset(address);
		if (start === void 0) return void 0;
		const cid = address.cid;
		const deltas = [];
		const seen = /* @__PURE__ */ new Set();
		let offset = start;
		let entry = await this.#entry(offset, cid);
		while (entry.base !== void 0) {
			seen.add(offset);
			if (seen.has(entry.base)) throw new TypeError(`${cid}: the delta at offset ${offset} leads back to a delta on its own way`);
			deltas.push(entry.data);
			offset = entry.base;
			entry = await this.#entry(offset, cid);
		}
		let payload = entry.data;
		for (let at = deltas.length - 1; at >= 0; at--) payload = GitPack.#apply(payload, deltas[at], cid);
		const header = new TextEncoder().encode(`${entry.type} ${payload.length}\0`);
		const framed = new Uint8Array(header.length + payload.length);
		framed.set(header);
		framed.set(payload, header.length);
		return GitObject.read(framed, address);
	}
	/** The type and the inflated data of the object at an offset, and the offset of its base where it is a delta. */
	async #entry(offset, cid) {
		const bytes = this.#bytes;
		const end = this.#ends.get(offset);
		if (end === void 0) throw new TypeError(`${cid}: a delta names the offset ${offset}, where no object of the pack starts`);
		const fault = (text) => /* @__PURE__ */ new TypeError(`${cid}: the object at offset ${offset} ${text}`);
		let at = offset;
		let byte = bytes[at++];
		const kind = byte >> 4 & 7;
		let size = byte & 15;
		for (let factor = 16; byte & 128; factor *= 128) {
			if (at >= end) throw fault("has a header that runs past it");
			if (factor > Number.MAX_SAFE_INTEGER) throw fault("names a size beyond what this reader holds exactly");
			byte = bytes[at++];
			size += (byte & 127) * factor;
			if (size > Number.MAX_SAFE_INTEGER) throw fault("names a size beyond what this reader holds exactly");
		}
		let base;
		if (kind === 6) {
			if (at >= end) throw fault("has a header that runs past it");
			byte = bytes[at++];
			let distance = byte & 127;
			while (byte & 128) {
				if (at >= end) throw fault("has a header that runs past it");
				if (distance >= offset) throw fault("names a base before the pack starts");
				byte = bytes[at++];
				distance = (distance + 1) * 128 + (byte & 127);
			}
			if (distance === 0 || distance > offset - 12) throw fault("names a base outside the pack");
			base = offset - distance;
		} else if (kind === 7) {
			if (at + 20 > end) throw fault("has a base id cut short");
			const id = bytes.subarray(at, at + 20);
			at += 20;
			base = this.#index.offset(Cid.of("git-raw", "sha1", id));
			if (base === void 0) throw fault(`names the base ${hex(id)}, which the pack does not hold`);
		} else if (GitPack.#types[kind] === void 0) throw fault(`is of type ${kind}, which git does not write`);
		const stream = bytes.subarray(at, end);
		const data = await Zlib.inflate(stream, (_, length) => {
			if (length > size) throw fault(`inflates to more than the ${size} bytes its header names`);
		}, (message) => fault(`has no zlib stream that ends where the object does: ${message}`));
		if (data.length !== size) throw fault(`inflates to ${data.length} bytes, its header names ${size}`);
		if (!Zlib.endsInAdler32(stream, data)) throw fault("has a zlib stream whose Adler-32 does not match");
		return {
			type: GitPack.#types[kind],
			data,
			base
		};
	}
	/** git's packed object types by their number; 6 and 7 are deltas, whose type is their base's. */
	static #types = {
		1: "commit",
		2: "tree",
		3: "blob",
		4: "tag"
	};
	static #apply(source, delta, cid) {
		const fault = (text) => /* @__PURE__ */ new TypeError(`${cid}: a delta ${text}`);
		if (delta.length < 4) throw fault(`of ${delta.length} bytes is shorter than git's 4`);
		let at = 0;
		const size = () => {
			let value = 0;
			let byte;
			let factor = 1;
			do {
				if (at >= delta.length) throw fault("ends within a size");
				if (factor > Number.MAX_SAFE_INTEGER) throw fault("names a size beyond what this reader holds exactly");
				byte = delta[at++];
				value += (byte & 127) * factor;
				factor *= 128;
				if (value > Number.MAX_SAFE_INTEGER) throw fault("names a size beyond what this reader holds exactly");
			} while (byte & 128);
			return value;
		};
		const base = size();
		if (base !== source.length) throw fault(`names a base of ${base} bytes, its base holds ${source.length}`);
		const named = size();
		let written = 0;
		for (const { length } of GitPack.#instructions(delta, at, source.length, fault)) {
			if (written + length > named) throw fault(`writes past the ${named} bytes it names`);
			written += length;
		}
		if (written !== named) throw fault(`writes ${written} bytes, it names ${named}`);
		const target = new Uint8Array(named);
		written = 0;
		for (const { from, length, copy } of GitPack.#instructions(delta, at, source.length, fault)) {
			target.set(copy ? source.subarray(from, from + length) : delta.subarray(from, from + length), written);
			written += length;
		}
		return target;
	}
	static *#instructions(delta, start, base, fault) {
		let at = start;
		while (at < delta.length) {
			const instruction = delta[at++];
			if (instruction === 0) throw fault(`holds the instruction 0, which git reserves, at byte ${at - 1}`);
			if (!(instruction & 128)) {
				if (at + instruction > delta.length) throw fault(`inserts ${instruction} bytes past its end`);
				yield {
					from: at,
					length: instruction,
					copy: false
				};
				at += instruction;
				continue;
			}
			let from = 0;
			let length = 0;
			for (let bit = 0; bit < 7; bit++) {
				if (!(instruction & 1 << bit)) continue;
				if (at >= delta.length) throw fault("ends within a copy");
				if (bit < 4) from += delta[at++] * 2 ** (8 * bit);
				else length += delta[at++] * 2 ** (8 * (bit - 4));
			}
			if (length === 0) length = 65536;
			if (from + length > base) throw fault(`copies ${length} bytes from ${from}, past its base's ${base}`);
			yield {
				from,
				length,
				copy: true
			};
		}
	}
};
//#endregion
//#region dependencies/metatrom-ag/Manu/main/habitats/node/file-system/ReadOnlyGitFolder.ts
/**
* Purpose: run git on one repository, whatever repository the environment
* names.
*
* Intention: a {@link ReadOnlyNodeFolder} that runs git; names where git works as
* the {@link GitRepository} there reads it.
*/
var ReadOnlyGitFolder = class extends ReadOnlyNodeFolder {
	/** The environment variables that tell git where it works, valued as git would find them in this folder: a working tree, its `.git` a folder or a pointer to one. */
	gitPlaces() {
		const repository = new GitRepository(this);
		const gitDir = repository.gitDir?.path ?? `${this.path}/.git`;
		const common = repository.commonDir?.path ?? gitDir;
		return {
			GIT_DIR: gitDir,
			GIT_WORK_TREE: this.path,
			GIT_INDEX_FILE: `${gitDir}/index`,
			GIT_OBJECT_DIRECTORY: `${common}/objects`,
			GIT_ALTERNATE_OBJECT_DIRECTORIES: "",
			GIT_COMMON_DIR: common,
			GIT_NAMESPACE: ""
		};
	}
	/** What git answers, as bytes; refused, naming the command and this folder, where git fails. */
	git(args, options = {}) {
		try {
			return process.getBuiltinModule("node:child_process").execFileSync("git", args, {
				cwd: this.path,
				stdio: [
					"pipe",
					"pipe",
					"pipe"
				],
				env: this.here(),
				...options
			});
		} catch (error) {
			throw new Error(`git ${args.join(" ")} failed in ${this.path}`, { cause: error });
		}
	}
	/** What git answers, as text without the line it ends on. */
	gitText(args, options = {}) {
		return this.git(args, options).toString("utf8").trim();
	}
	/** The process environment with each of those variables that is set redirected to this folder, as git would find it here. */
	here() {
		const env = { ...process.env };
		if (!elsewhere.some((name) => env[name] !== void 0)) return env;
		const places = this.gitPlaces();
		for (const name of elsewhere) if (env[name] !== void 0) env[name] = places[name];
		return env;
	}
};
const elsewhere = [
	"GIT_DIR",
	"GIT_WORK_TREE",
	"GIT_INDEX_FILE",
	"GIT_OBJECT_DIRECTORY",
	"GIT_ALTERNATE_OBJECT_DIRECTORIES",
	"GIT_COMMON_DIR",
	"GIT_NAMESPACE"
];
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/0field/workbench/registerOwnBuild.ts
function registerOwnBuild(defined, running) {
	if (defined.name !== "OField") throw new Error("/runner/work/Manu/Manu/.smartobject-builder/dependencies/metatrom-ag/Manu/main/OField.descriptor.jsonld describes the 0field's own module, which defines " + defined.name + " rather than OField");
	BuiltWorkbench.use({
		workbench: "{\n  \"@context\": {\n    \"@vocab\": \"0field://metatrom-ag/Manu/\",\n    \"Workbench\": \"0field://metatrom-ag/Manu/Workbench\",\n    \"classes\": {\n      \"@id\": \"0field://metatrom-ag/Manu/classes\",\n      \"@type\": \"@id\",\n      \"@container\": \"@set\"\n    },\n    \"version\": \"0field://metatrom-ag/Manu/version\",\n    \"Cid\": \"0field://metatrom-ag/Manu/common/0field/Cid\",\n    \"OFieldIri\": \"0field://metatrom-ag/Manu/common/0field/OFieldIri\",\n    \"Descriptor\": \"0field://metatrom-ag/Manu/common/0field/descriptor/Descriptor\",\n    \"JsonObject\": \"0field://metatrom-ag/Manu/common/0field/json/JsonObject\",\n    \"StringMap\": \"0field://metatrom-ag/Manu/common/0field/json/StringMap\",\n    \"BareSpecifier\": \"0field://metatrom-ag/Manu/common/0field/npm/BareSpecifier\",\n    \"PackageManifest\": \"0field://metatrom-ag/Manu/common/0field/npm/PackageManifest\",\n    \"Releases\": \"0field://metatrom-ag/Manu/common/0field/seedbank/Releases\",\n    \"Tags\": \"0field://metatrom-ag/Manu/common/0field/seedbank/Tags\",\n    \"BuiltWorkbench\": \"0field://metatrom-ag/Manu/common/0field/workbench/BuiltWorkbench\",\n    \"Carrier\": \"0field://metatrom-ag/Manu/common/0field/workbench/Carrier\",\n    \"Described\": \"0field://metatrom-ag/Manu/common/0field/workbench/Described\",\n    \"MountedWorkbench\": \"0field://metatrom-ag/Manu/common/0field/workbench/MountedWorkbench\",\n    \"View\": \"0field://metatrom-ag/Manu/common/View\",\n    \"Entry\": \"0field://metatrom-ag/Manu/common/file-system/Entry\",\n    \"GitConfig\": \"0field://metatrom-ag/Manu/common/file-system/git/GitConfig\",\n    \"GitModules\": \"0field://metatrom-ag/Manu/common/file-system/git/GitModules\",\n    \"GitNotes\": \"0field://metatrom-ag/Manu/common/file-system/git/GitNotes\",\n    \"GitRepository\": \"0field://metatrom-ag/Manu/common/file-system/git/GitRepository\",\n    \"Zlib\": \"0field://metatrom-ag/Manu/common/file-system/git/Zlib\",\n    \"GitBlocks\": \"0field://metatrom-ag/Manu/common/file-system/git/blocks/GitBlocks\",\n    \"GitCommit\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitCommit\",\n    \"GitHeaders\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitHeaders\",\n    \"GitObject\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitObject\",\n    \"GitSnapshot\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitSnapshot\",\n    \"GitTag\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitTag\",\n    \"GitTree\": \"0field://metatrom-ag/Manu/common/file-system/git/objects/GitTree\",\n    \"GitPack\": \"0field://metatrom-ag/Manu/common/file-system/git/packs/GitPack\",\n    \"GitPackIndex\": \"0field://metatrom-ag/Manu/common/file-system/git/packs/GitPackIndex\",\n    \"GitRefs\": \"0field://metatrom-ag/Manu/common/file-system/git/refs/GitRefs\",\n    \"GraphNode\": \"0field://metatrom-ag/Manu/common/graphs/GraphNode\",\n    \"RootedTreeNode\": \"0field://metatrom-ag/Manu/common/graphs/RootedTreeNode\",\n    \"ModuleHookChain\": \"0field://metatrom-ag/Manu/common/loading/ModuleHookChain\",\n    \"Program\": \"0field://metatrom-ag/Manu/common/loading/Program\",\n    \"JsonLd\": \"0field://metatrom-ag/Manu/common/persistence/JsonLd\",\n    \"LayeredStorage\": \"0field://metatrom-ag/Manu/common/persistence/LayeredStorage\",\n    \"Persistence\": \"0field://metatrom-ag/Manu/common/persistence/Persistence\",\n    \"Arcs\": \"0field://metatrom-ag/Manu/common/persistence/relations/Arcs\",\n    \"Relation\": \"0field://metatrom-ag/Manu/common/persistence/relations/Relation\",\n    \"RelationList\": \"0field://metatrom-ag/Manu/common/persistence/relations/RelationList\",\n    \"RelationMap\": \"0field://metatrom-ag/Manu/common/persistence/relations/RelationMap\",\n    \"RelationSet\": \"0field://metatrom-ag/Manu/common/persistence/relations/RelationSet\",\n    \"BrowserKernel\": \"0field://metatrom-ag/Manu/habitats/browser/BrowserKernel\",\n    \"BrowserOFieldHook\": \"0field://metatrom-ag/Manu/habitats/browser/BrowserOFieldHook\",\n    \"BrowserStorage\": \"0field://metatrom-ag/Manu/habitats/browser/BrowserStorage\",\n    \"BunKernel\": \"0field://metatrom-ag/Manu/habitats/bun/BunKernel\",\n    \"DenoKernel\": \"0field://metatrom-ag/Manu/habitats/deno/DenoKernel\",\n    \"ReadOnlyGitFolder\": \"0field://metatrom-ag/Manu/habitats/node/file-system/ReadOnlyGitFolder\",\n    \"ReadOnlyNodeFile\": \"0field://metatrom-ag/Manu/habitats/node/file-system/ReadOnlyNodeFile\",\n    \"ReadOnlyNodeFolder\": \"0field://metatrom-ag/Manu/habitats/node/file-system/ReadOnlyNodeFolder\",\n    \"ReadOnlyNodeStorage\": \"0field://metatrom-ag/Manu/habitats/node/file-system/ReadOnlyNodeStorage\",\n    \"NodeInstaller\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeInstaller\",\n    \"NodeKernel\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeKernel\",\n    \"NodeNpmHook\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeNpmHook\",\n    \"NodeOFieldHook\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeOFieldHook\",\n    \"NodeReleaseHook\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeReleaseHook\",\n    \"NodeStores\": \"0field://metatrom-ag/Manu/habitats/node/loading/NodeStores\",\n    \"RunningOFieldHook\": \"0field://metatrom-ag/Manu/habitats/node/loading/RunningOFieldHook\",\n    \"object\": {\n      \"@type\": \"@id\"\n    }\n  },\n  \"@id\": \"0field://metatrom-ag/Manu\",\n  \"@type\": \"Workbench\",\n  \"classes\": [\n    \"OField.descriptor.jsonld\",\n    \"common/0field/Cid.descriptor.jsonld\",\n    \"common/0field/OFieldIri.descriptor.jsonld\",\n    \"common/0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"common/0field/json/JsonObject.descriptor.jsonld\",\n    \"common/0field/json/StringMap.descriptor.jsonld\",\n    \"common/0field/npm/BareSpecifier.descriptor.jsonld\",\n    \"common/0field/npm/PackageManifest.descriptor.jsonld\",\n    \"common/0field/seedbank/Releases.descriptor.jsonld\",\n    \"common/0field/seedbank/Tags.descriptor.jsonld\",\n    \"common/0field/workbench/BuiltWorkbench.descriptor.jsonld\",\n    \"common/0field/workbench/Carrier.descriptor.jsonld\",\n    \"common/0field/workbench/Described.descriptor.jsonld\",\n    \"common/0field/workbench/MountedWorkbench.descriptor.jsonld\",\n    \"common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"common/View.descriptor.jsonld\",\n    \"common/file-system/Entry.descriptor.jsonld\",\n    \"common/file-system/git/GitConfig.descriptor.jsonld\",\n    \"common/file-system/git/GitModules.descriptor.jsonld\",\n    \"common/file-system/git/GitNotes.descriptor.jsonld\",\n    \"common/file-system/git/GitRepository.descriptor.jsonld\",\n    \"common/file-system/git/Zlib.descriptor.jsonld\",\n    \"common/file-system/git/blocks/GitBlocks.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitCommit.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitHeaders.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitObject.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitSnapshot.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitTag.descriptor.jsonld\",\n    \"common/file-system/git/objects/GitTree.descriptor.jsonld\",\n    \"common/file-system/git/packs/GitPack.descriptor.jsonld\",\n    \"common/file-system/git/packs/GitPackIndex.descriptor.jsonld\",\n    \"common/file-system/git/refs/GitRefs.descriptor.jsonld\",\n    \"common/graphs/GraphNode.descriptor.jsonld\",\n    \"common/graphs/RootedTreeNode.descriptor.jsonld\",\n    \"common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"common/loading/Program.descriptor.jsonld\",\n    \"common/persistence/JsonLd.descriptor.jsonld\",\n    \"common/persistence/LayeredStorage.descriptor.jsonld\",\n    \"common/persistence/Persistence.descriptor.jsonld\",\n    \"common/persistence/relations/Arcs.descriptor.jsonld\",\n    \"common/persistence/relations/Relation.descriptor.jsonld\",\n    \"common/persistence/relations/RelationList.descriptor.jsonld\",\n    \"common/persistence/relations/RelationMap.descriptor.jsonld\",\n    \"common/persistence/relations/RelationSet.descriptor.jsonld\",\n    \"habitats/browser/BrowserKernel.descriptor.jsonld\",\n    \"habitats/browser/BrowserOFieldHook.descriptor.jsonld\",\n    \"habitats/browser/BrowserStorage.descriptor.jsonld\",\n    \"habitats/bun/BunKernel.descriptor.jsonld\",\n    \"habitats/deno/DenoKernel.descriptor.jsonld\",\n    \"habitats/node/file-system/ReadOnlyGitFolder.descriptor.jsonld\",\n    \"habitats/node/file-system/ReadOnlyNodeFile.descriptor.jsonld\",\n    \"habitats/node/file-system/ReadOnlyNodeFolder.descriptor.jsonld\",\n    \"habitats/node/file-system/ReadOnlyNodeStorage.descriptor.jsonld\",\n    \"habitats/node/loading/NodeInstaller.descriptor.jsonld\",\n    \"habitats/node/loading/NodeKernel.descriptor.jsonld\",\n    \"habitats/node/loading/NodeNpmHook.descriptor.jsonld\",\n    \"habitats/node/loading/NodeOFieldHook.descriptor.jsonld\",\n    \"habitats/node/loading/NodeReleaseHook.descriptor.jsonld\",\n    \"habitats/node/loading/NodeStores.descriptor.jsonld\",\n    \"habitats/node/loading/RunningOFieldHook.descriptor.jsonld\"\n  ],\n  \"version\": \"0.111.1\"\n}\n",
		classes: {
			"OField": defined,
			"common/0field/Cid": Cid,
			"common/0field/OFieldIri": OFieldIri,
			"common/0field/descriptor/Descriptor": Descriptor,
			"common/0field/json/JsonObject": JsonObject,
			"common/0field/json/StringMap": StringMap,
			"common/0field/npm/BareSpecifier": BareSpecifier,
			"common/0field/npm/PackageManifest": PackageManifest,
			"common/0field/seedbank/Releases": Releases,
			"common/0field/seedbank/Tags": Tags,
			"common/0field/workbench/BuiltWorkbench": BuiltWorkbench,
			"common/0field/workbench/Carrier": Carrier,
			"common/0field/workbench/Described": Described,
			"common/0field/workbench/MountedWorkbench": MountedWorkbench,
			"common/0field/workbench/Workbench": Workbench,
			"common/View": TypedView,
			"common/file-system/Entry": Entry,
			"common/file-system/git/GitConfig": GitConfig,
			"common/file-system/git/GitModules": GitModules,
			"common/file-system/git/GitNotes": GitNotes,
			"common/file-system/git/GitRepository": GitRepository,
			"common/file-system/git/Zlib": Zlib,
			"common/file-system/git/blocks/GitBlocks": GitBlocks,
			"common/file-system/git/objects/GitCommit": GitCommit,
			"common/file-system/git/objects/GitHeaders": GitHeaders,
			"common/file-system/git/objects/GitObject": GitObject,
			"common/file-system/git/objects/GitSnapshot": GitSnapshot,
			"common/file-system/git/objects/GitTag": GitTag,
			"common/file-system/git/objects/GitTree": GitTree,
			"common/file-system/git/packs/GitPack": GitPack,
			"common/file-system/git/packs/GitPackIndex": GitPackIndex,
			"common/file-system/git/refs/GitRefs": GitRefs,
			"common/graphs/GraphNode": GraphNode,
			"common/graphs/RootedTreeNode": RootedTreeNode,
			"common/loading/ModuleHookChain": ModuleHookChain,
			"common/loading/Program": Program,
			"common/persistence/JsonLd": JsonLd,
			"common/persistence/LayeredStorage": LayeredStorage,
			"common/persistence/Persistence": Persistence,
			"common/persistence/relations/Arcs": Arcs,
			"common/persistence/relations/Relation": Relation,
			"common/persistence/relations/RelationList": RelationList,
			"common/persistence/relations/RelationMap": RelationMap,
			"common/persistence/relations/RelationSet": RelationSet,
			"habitats/browser/BrowserKernel": BrowserKernel,
			"habitats/browser/BrowserOFieldHook": BrowserOFieldHook,
			"habitats/browser/BrowserStorage": BrowserStorage,
			"habitats/bun/BunKernel": BunKernel,
			"habitats/deno/DenoKernel": DenoKernel,
			"habitats/node/file-system/ReadOnlyGitFolder": ReadOnlyGitFolder,
			"habitats/node/file-system/ReadOnlyNodeFile": ReadOnlyNodeFile,
			"habitats/node/file-system/ReadOnlyNodeFolder": ReadOnlyNodeFolder,
			"habitats/node/file-system/ReadOnlyNodeStorage": ReadOnlyNodeStorage,
			"habitats/node/loading/NodeInstaller": NodeInstaller,
			"habitats/node/loading/NodeKernel": NodeKernel,
			"habitats/node/loading/NodeNpmHook": NodeNpmHook,
			"habitats/node/loading/NodeOFieldHook": NodeOFieldHook,
			"habitats/node/loading/NodeReleaseHook": NodeReleaseHook,
			"habitats/node/loading/NodeStores": NodeStores,
			"habitats/node/loading/RunningOFieldHook": RunningOFieldHook
		},
		files: {
			"OField.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"OField.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreif4jjca555x3vwwd7ifamfzt6uovjphwanvfr7r4a4gujdbwjliuu\",\n  \"reads\": {\n    \"./SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"./common/0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"./common/0field/workbench/BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\",\n    \"./common/0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"./common/0field/workbench/registerOwnBuild.ts\": \"bafkreigf63pudckn5rt4htt5uiu6fpxou7fjkeymrpsxmlfa73z4zwgpya\",\n    \"./common/View.ts\": \"bafkreidnpwgg46mi6uzgifsbd2qdublcuntoldhdjgoqfeksi2sifufboe\",\n    \"./common/lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"./common/loading/Manu.ts\": \"bafkreiay4bo6b35oyjwvafvf37oezhpz34m4mzxmpu5kvdrmqbgtvi4gla\",\n    \"./common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"./common/loading/Program.ts\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n    \"./common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"./common/persistence/relations/Relation.ts\": \"bafkreiap3gr7lfsmtlvd2su56dvd2e27gccytl7naejljpwj3tum4jpcnq\",\n    \"./habitats/browser/BrowserKernel.ts\": \"bafkreiajrobrrdwhwl6gsbrhaqf62f3xtxyinbt2yigbolxnp5rf4e6ixa\",\n    \"./habitats/bun/BunKernel.ts\": \"bafkreihb23txdrez2thd5mf3mobfhhlq4bmhbklmw3jskomem67r5nhdwy\",\n    \"./habitats/deno/DenoKernel.ts\": \"bafkreidhxthopn7wq4eak2wgeef4hjuqydnybnfdln7s334eov7m2ac67u\",\n    \"./habitats/node/file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n    \"./habitats/node/loading/NodeKernel.ts\": \"bafkreidjxpe7kcm6cgstktxetrpojvincrofx6kpyt6tjbmlufdxiyafhi\"\n  },\n  \"module\": \"./0field.ts\",\n  \"purpose\": \"the 0field — an operating system interface that works in any environment.\",\n  \"intention\": \"follows the Imago strategy — every part fits into what already exists. It speaks to the {@link Manu} each habitat realizes — {@link NodeKernel}, {@link DenoKernel}, {@link BunKernel}, {@link BrowserKernel} — and knows only that contract; it runs each {@link Program} its realm was started with — a process's file, a tab's script tags — and every program run beside them, each with its own address and words, shows one that is no {@link View} in the View its program names, and speaks to every SmartObject that carries this file as released and takes from its exports what it builds on, the realm's {@link persistence} and the kernel's {@link ModuleHookChain} among them, and the {@link ModuleHook} a hook written outside this tree realizes. It hands itself to {@link registerOwnBuild}, so a build of it registers its own workbench before it starts.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"Record<string, never>\"\n    ]\n  },\n  \"uses\": [\n    \"common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"common/loading/Program.descriptor.jsonld\",\n    \"common/0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"habitats/node/file-system/ReadOnlyNodeFolder.descriptor.jsonld\",\n    \"common/0field/OFieldIri.descriptor.jsonld\",\n    \"habitats/browser/BrowserKernel.descriptor.jsonld\",\n    \"habitats/bun/BunKernel.descriptor.jsonld\",\n    \"habitats/deno/DenoKernel.descriptor.jsonld\",\n    \"habitats/node/loading/NodeKernel.descriptor.jsonld\",\n    \"common/persistence/Persistence.descriptor.jsonld\",\n    \"common/persistence/relations/Relation.descriptor.jsonld\",\n    \"common/View.descriptor.jsonld\",\n    \"common/0field/workbench/BuiltWorkbench.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"start\",\n      \"documentation\": \"Starts the kernel of this habitat — any other environment is named as not implemented yet —, awaits the check of every copy a build registered until then, one registered while it waits among them ({@link BuiltWorkbench.describedBeforePrograms}) — where one is refused, or a binding is refused until then, says each refusal once, begins no program and rejects {@link words} with an AggregateError of the refusals, {@link started} settling as after a program that failed to start; a copy registered later that is refused is said once, the programs running on —, then each program the realm was started with, in order, as {@link OField.run} runs one, the first hearing the words {@link words} resolves to, and waits until each one's start has finished; {@link words} resolves to none where the realm names no program. A test is no program; its runner runs it. The started file imports {@link SmartObject} from here, and so starts the 0field by being run.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"run\",\n      \"documentation\": \"Runs one more program in the running kernel, beside every other, once the kernel has started, and hands it out as it begins; its {@link Program.finished} settles once its start has finished. The address is a URL, a 0field IRI resolved from the started file's place as its imports are, or a path read from that place; a test file, or an address or a view on a data ref, is refused before anything begins, naming it. The program is the model its file names by a default export that is a `URL` or a 0field IRI string, restored through {@link persistence}, hearing every word; or the file's default export, a {@link SmartObject} class created without arguments, or, where the first word is a model's address, that model restored through {@link persistence} where it is the exported class's and refused otherwise, hearing the words after it. Where the file lacks such an export, the starter's error names the file. Where `attach` names a place, the habitat shows the SmartObject there before it starts, as its kernel attaches; only then, where `view` names a file, read as the address is, a SmartObject that is no {@link View} is shown in that file's default export, created without arguments, refused, naming the file, where it exports no View; a View shows as itself. Before it locates the file, it fills the stores with the release a 0field IRI address names, before it imports the file, with what the descriptor beside that file uses, and before it restores a model, with the release its 0field IRI names and what the model names, as {@link Manu.fill} fills them — through GitHub where a store lacks one. Where its start fails, the 0field reports it as it reports a started program's, and fails the process, whether or not the caller awaits {@link Program.finished} and handles the failure.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"{ words = [], attach, view }\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"words\",\n                \"optional\": true,\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"attach\",\n                \"optional\": true,\n                \"type\": \"string\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"view\",\n                \"optional\": true,\n                \"type\": \"string\"\n              }\n            ]\n          },\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"common/loading/Program.descriptor.jsonld\"\n            }\n          ]\n        }\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"programs\",\n      \"readonly\": true,\n      \"documentation\": \"The programs it runs, in the order they began.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"common/loading/Program.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"programOf\",\n      \"documentation\": \"The program running a SmartObject; none for a SmartObject no program runs.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"smartObject\",\n          \"type\": \"SmartObject\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"common/loading/Program.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/Cid.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Cid.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n  \"reads\": {},\n  \"purpose\": \"name content by what it holds, so whoever holds the same bytes names them alike.\",\n  \"intention\": \"realizes the CIDv1 of the multiformats specifications in its base32 spelling, for two combinations of codec and hash alone: git-raw over sha1, the address a `GitObject` is read by, and raw over sha2-256.\\n\\n@see https://github.com/multiformats/cid @see https://github.com/multiformats/multicodec/blob/master/table.csv\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"cid\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"cid\",\n          \"type\": \"string\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The CIDv1 of a digest already computed, at once: refused where the codec and hash are no combination this class reads, or where the digest's length is not its hash's.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"codec\",\n          \"type\": \"Codec\"\n        },\n        {\n          \"name\": \"hash\",\n          \"type\": \"Hash\"\n        },\n        {\n          \"name\": \"digest\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"Cid.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"cid\",\n      \"readonly\": true,\n      \"documentation\": \"The CID as it is written, base32 lower with its multibase prefix `b`.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"version\",\n      \"readonly\": true,\n      \"documentation\": \"The CID's version, 1: a CIDv0 is spelled in base58btc, which is not read.\",\n      \"type\": \"1\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"codec\",\n      \"readonly\": true,\n      \"documentation\": \"The codec of the content, by its name in the multicodec table.\",\n      \"type\": \"Codec\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"hash\",\n      \"readonly\": true,\n      \"documentation\": \"The hash function of its multihash, by its name in the multicodec table.\",\n      \"type\": \"Hash\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"digest\",\n      \"readonly\": true,\n      \"documentation\": \"The digest of its multihash, read afresh at each call.\",\n      \"type\": \"Uint8Array\"\n    }\n  ]\n}\n",
			"common/0field/OFieldIri.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"OFieldIri.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n  \"reads\": {\n    \"./seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\"\n  },\n  \"purpose\": \"identify a SmartObject, or a version of it, the same way wherever it is stored.\",\n  \"intention\": \"realizes the IRI of a JSON-LD node's `@id` and `@type`; each graph resolves it to its own address, such as a path, a hash or a CID.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"OFieldIriModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"source\",\n            \"optional\": true,\n            \"documentation\": \"Where to fetch from — `npm`, `github`, `ipfs`, `peer:<did>`; a URI naming one is refused when it is loaded.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"namespace\",\n            \"documentation\": \"A NobleId, or `npm`.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"name\",\n            \"documentation\": \"The SmartObject's name within its namespace — its class's, or an npm package's, a scope included.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"ref\",\n            \"optional\": true,\n            \"documentation\": \"A release, tag, branch or other git ref, sha, CID, version or dist-tag, or a range `^X[.Y[.Z]]` or `~X.Y[.Z]`. Absent and `latest` are kept apart. Written `@<ref>:<subpath>`; a git ref holds no `:`, so its slashes stay as they are, and only a `%` in it is written `%25`.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"subpath\",\n            \"optional\": true,\n            \"documentation\": \"A file of the code or a model stored with it: an IRI addresses every node a SmartObject is read from or stored as.\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"seedbank/Releases.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"uri\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"OFieldIriModel\"\n            ]\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The 0field IRI an IRI is; none where it is no 0field IRI, or none in canonical form.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"OFieldIri.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"ofWorkbench\",\n      \"static\": true,\n      \"documentation\": \"The 0field IRI a workbench names itself by in its `@id`, `0field://<namespace>/<Name>`; none for anything else: no string, no 0field IRI, an npm package, or one naming a source, a ref or a subpath.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"OFieldIri.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"isAbsolute\",\n      \"static\": true,\n      \"documentation\": \"Whether a reference names its scheme, so it is read as it stands rather than against a base: a 0field IRI, whose scheme starts with a digit, or any reference whose scheme RFC 3986 reads, a letter first. A URL parser takes `0field://…` against its base as a path below it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"reference\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"unpinned\",\n      \"static\": true,\n      \"documentation\": \"An IRI as it names no ref: a 0field IRI without its ref, anything else — no 0field IRI — as it stands.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"isDataRef\",\n      \"static\": true,\n      \"documentation\": \"Whether a ref is a data ref — under `refs/` and no branch — which holds what is stored as data, never code to run; a ref read with what follows it, as a path continues it, is told apart as the ref alone.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"isPinned\",\n      \"static\": true,\n      \"documentation\": \"Whether a ref pins what it names — a sha, a version or a range of versions — where any other ref names a head that moves.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The 0field IRI a reference naming no scheme names, read against this one as RFC 3986 resolves it — `//`, `/`, `.` and `..` as they read there — with every part kept as written, a range and what a URL would percent-encode among them. A fragment is cut before it is resolved, as no 0field IRI has one; no 0field IRI has a query either, so a `?` is part of the path. Refused, naming the fault, where it names no 0field IRI in canonical form.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"reference\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"OFieldIri.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"toString\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"string\"\n    }\n  ]\n}\n",
			"common/0field/descriptor/Descriptor.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Descriptor.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n  \"reads\": {\n    \"../json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\"\n  },\n  \"purpose\": \"say which methods a SmartObject's class declares, what it relates to and which module it is, as the descriptor beside it names them.\",\n  \"intention\": \"reads a `<Class>.descriptor.jsonld`, which Descriptor's Generator writes beside the class.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"DescriptorModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"members\",\n            \"documentation\": \"Of its members, the methods.\",\n            \"type\": \"Method[]\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"base\",\n            \"optional\": true,\n            \"documentation\": \"The `@id` its `extends` links to, where it links to one.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"uses\",\n            \"documentation\": \"What it uses, each as it names it.\",\n            \"type\": \"string[]\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"module\",\n            \"optional\": true,\n            \"documentation\": \"The module it describes, where it names one; else `<Class>.ts` beside it.\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"Reads a descriptor's text, `at` naming where it was read, as a stored text is read, a leading byte order mark dropped: of its members each method's name, `static`, `system` and communication pattern; its `module`, where it names one; its `extends` linked by `@id` as its base — a base named by name alone is the running 0field's own, and none is read —; and each of its `uses`. Refused, naming `at`, where the text is no JSON object, its members no list, a member no object or of a kind other than `method` or `property`, and where a method's name is no text, its `static` or `system` anything but `true` where given, or its communication pattern absent — as a Descriptor before 0.32 wrote it — or none of the four; where its `module` is no text, its `uses` no list of texts, its `extends` no object, or its `extends.expression` neither a name nor an object naming an `@id`.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"text\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"at\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"Descriptor.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"moduleOf\",\n      \"static\": true,\n      \"documentation\": \"The `module` a descriptor's text names, where it names one, read as {@link Descriptor.read} reads it and nothing else of the text; refused, naming `at`, where the text is no JSON object or its `module` is no text.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"text\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"at\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"common/0field/json/JsonObject.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"JsonObject.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigy2xq5g52kc62fei5wlsnwyqxewts3dmzakrh2amzmzlsuktvkoa\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\"\n  },\n  \"purpose\": \"keep the JSON object a file holds as a SmartObject's model.\",\n  \"intention\": \"the base of the SmartObjects whose model is a JSON file of the store or the repository; reads it through {@link File.readJsonObject}.\",\n  \"extends\": {\n    \"expression\": \"SmartObject.Class\",\n    \"typeArguments\": [\n      \"TModel\"\n    ]\n  },\n  \"uses\": [\n    \"../../file-system/Entry.descriptor.jsonld\",\n    \"../descriptor/Descriptor.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"source\",\n          \"type\": {\n            \"types\": [\n              \"File\",\n              \"TModel\"\n            ]\n          }\n        }\n      ]\n    }\n  ]\n}\n",
			"common/0field/json/StringMap.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"StringMap.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreic2wyvtmivoowvz7scskkckdw7oksa7vd62odjfjdjvdfvk4zvd4q\",\n  \"reads\": {\n    \"../../file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"./JsonObject.ts\": \"bafkreigy2xq5g52kc62fei5wlsnwyqxewts3dmzakrh2amzmzlsuktvkoa\"\n  },\n  \"purpose\": \"keep a JSON file of names mapped to strings, and answer by name.\",\n  \"intention\": \"a {@link JsonObject}.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"JsonObject.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"{ [key: string]: string }\"\n    ]\n  },\n  \"realizes\": [\n    \"JsonObject.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../file-system/Entry.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"source\",\n          \"type\": {\n            \"types\": [\n              \"File\",\n              \"{ [key: string]: string }\"\n            ]\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"The string a name maps to; none where it maps none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"key\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"documentation\": \"Whether a name maps to a string.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"key\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\"\n    }\n  ]\n}\n",
			"common/0field/npm/BareSpecifier.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BareSpecifier.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiekx3bu7lpfspejhxgsooc63mldqpg3f67uvel563wrcbaien65t4\",\n  \"reads\": {},\n  \"purpose\": \"tell a package's name from the path inside it in a bare import.\",\n  \"intention\": \"the npm hook splits the bare imports a stored package makes with it, and a package manifest tells a bare import target by it.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"name\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"subpath\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"is\",\n      \"static\": true,\n      \"documentation\": \"Neither relative, absolute, a URL nor a package's own `#import`.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"documentation\": \"The package's name, read-only, as a parsed specifier is a value: a getter without a setter refuses the field's write.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"subpath\",\n      \"readonly\": true,\n      \"documentation\": \"The path inside the package, read-only as its name is.\",\n      \"type\": \"string\"\n    }\n  ]\n}\n",
			"common/0field/npm/PackageManifest.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"PackageManifest.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreifmprbvjhyz4tioibxlxbjwq7cnjm37pd4rfmagznrkf5ehb5n3cq\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../json/JsonObject.ts\": \"bafkreigy2xq5g52kc62fei5wlsnwyqxewts3dmzakrh2amzmzlsuktvkoa\",\n    \"./BareSpecifier.ts\": \"bafkreiekx3bu7lpfspejhxgsooc63mldqpg3f67uvel563wrcbaien65t4\"\n  },\n  \"purpose\": \"say which file of a package its manifest names for an import of it.\",\n  \"intention\": \"a {@link JsonObject} over `package.json`; the npm hook asks it for the entry of a subpath under the habitat's conditions, by Node's package entry points, and for the target of a `#…` import its own files make, by Node's subpath imports, matched the same way. Where a package has no exports, the hook searches the package's folder from the `main` named here.\\n\\n@see https://nodejs.org/api/packages.html#package-entry-points @see https://nodejs.org/api/packages.html#subpath-imports\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../json/JsonObject.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"{ [key: string]: Serializable }\"\n    ]\n  },\n  \"realizes\": [\n    \"../json/JsonObject.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../descriptor/Descriptor.descriptor.jsonld\",\n    \"BareSpecifier.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"entry\",\n      \"documentation\": \"The file it names for a subpath — `.` or `./<path>` — as a path inside the package: by `exports` under the conditions given, else `main` as written, else `index.js`. Undefined where `exports` does not export it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"subpath\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"conditions\",\n          \"type\": {\n            \"elementType\": \"string\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"import\",\n      \"documentation\": \"The target a `#…` import names under the conditions given, as `imports` writes it: a path inside the package, starting with `./`, or a bare specifier, for the importer's own dependencies. Undefined where `imports` maps none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"conditions\",\n          \"type\": {\n            \"elementType\": \"string\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/seedbank/Releases.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Releases.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n  \"reads\": {},\n  \"purpose\": \"decide which of a thing's versions or tags a ref names: its latest release, or the highest release within a range.\",\n  \"intention\": \"the oField hook asks it over the names a workbench's `Tags` hold, the npm hook over a package's version folders, and `OFieldIri` reads the ranges a ref may name from it. It reads a version by SemVer 2.0, a range as npm does.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"elementType\": \"string\"\n      }\n    ]\n  },\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"range\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"A range a ref may name: `^X[.Y[.Z]]` or `~X.Y[.Z]`, its parts without leading zeros and at most 15 digits.\",\n      \"type\": \"RegExp\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"latest\",\n      \"readonly\": true,\n      \"documentation\": \"The highest stable one — `X.Y.Z` or `vX.Y.Z`, each part at most 15 digits, by SemVer 2.0 precedence, as named; a pre-release or any other tag never is.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"named\",\n      \"documentation\": \"The tag or sha a ref names: the latest release for none or `latest`, the highest within a range for one, the ref itself otherwise; none where no release is there to name.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"within\",\n      \"documentation\": \"The highest stable one within a range, as named — `^X[.Y[.Z]]` up to the next change of its first part that is not zero, or of its last given part where all are zero; `~X.Y[.Z]` up to the next minor. None where none is within it; refused where the range is none of these.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"range\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/seedbank/Tags.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Tags.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreib3h5h254ystfsxrsma6kncvp6wxbsini6mnm7f5dxixn6posxmuq\",\n  \"reads\": {\n    \"../../file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"./Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\"\n  },\n  \"purpose\": \"say which releases of a workbench a store holds, each by its tag, and where its tree stands.\",\n  \"intention\": \"reads the trees Core's installer keeps in a store through a {@link Folder}, each by the version its {@link Workbench} names — written by Descriptor's Generator, so a tree says its own version; {@link Releases} chooses the latest. The oField hook uses it to find the tree a tag or no ref names, and each realization of `Stores` to find the workbenches they hold a release of.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"{\\n  /** Each tag, `v<version>` as Changeset tags a release, to the sha of its tree. */\\n  [tag: string]: string\\n}\"\n    ]\n  },\n  \"uses\": [\n    \"../../file-system/Entry.descriptor.jsonld\",\n    \"../workbench/Workbench.descriptor.jsonld\",\n    \"Releases.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"store\",\n          \"type\": \"Folder\"\n        },\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"latest\",\n      \"readonly\": true,\n      \"documentation\": \"The tag of its highest stable release; none where the store holds no tree of it.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/workbench/BuiltWorkbench.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BuiltWorkbench.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\",\n  \"reads\": {\n    \"../OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\",\n    \"../seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n    \"./Carrier.ts\": \"bafkreiecxv4uas6p4fen64yfdrogpyye2q4z6igqsgr5ccdccxd6a7vavy\",\n    \"./Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\"\n  },\n  \"purpose\": \"let a SmartObject run with its seedbank empty, from the workbench its build carries.\",\n  \"intention\": \"one is the {@link Workbench} a built SmartObject carries — its `workbench.jsonld` as text, the classes it lists and its data files — registered by the build as it loads, for the realm. In Node, Deno and Bun the kernel asks it for a type's class and fills none of it, and the storage reads, finds and lists its texts there, before any store. The 0field's own build registers through `registerOwnBuild`, marking itself as running, and the kernel asks it whether the 0field it runs for is built. Once started, that kernel describes each copy a build registers, and `OField` awaits those registered before its programs begin, and each a beside form announced before then. A class a build inlines from another tree is bound to its copy as its module evaluates, through the {@link Carrier} the build hands it.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"BuiltWorkbenchModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"@id\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"version\",\n            \"optional\": true,\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../descriptor/Descriptor.descriptor.jsonld\",\n    \"../OFieldIri.descriptor.jsonld\",\n    \"../seedbank/Releases.descriptor.jsonld\",\n    \"Carrier.descriptor.jsonld\",\n    \"Workbench.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"announce\",\n      \"static\": true,\n      \"documentation\": \"Announces that the module at `from`, a beside form, registers its build through {@link BuiltWorkbench.use} once it has evaluated, so programs begin only once it has — the build's first statement, before any module it bundles evaluates and awaits at its top level. Nothing once programs have begun, or for a URL announced already. Where the module's evaluation fails before it registers, the programs begin no more, and its error is the refusal said.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"from\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"use\",\n      \"static\": true,\n      \"documentation\": \"Registers the workbench a built SmartObject carries, called by the build as it loads: its `workbench.jsonld` as text, the class of each descriptor that lists in `classes` — `X.descriptor.jsonld`'s by `X`, the path its type names within the workbench — and each data file by its path. In Node, Deno and Bun what it carries is then read from here before any store, and counted as held when the kernel fills the stores. Each text is kept as a stored one is read, a leading byte order mark dropped, and the one registered holds in its model the `@id` and the version its text names. Refused, naming it, where the text names no workbench by a 0field IRI of its own or lists its classes as anything but descriptor paths, where a class it lists is not carried, where a file's path is no plain path within the workbench — `./`, `..`, `\\\\`, a leading or a doubled `/` — or is its `workbench.jsonld`, and where another text of that workbench, or other inlined classes or bindings, are registered already; the same texts again leave the first registration as it is, its classes the ones answered — other class objects with those texts, a second copy of the same build, are registered as a copy of their own, which {@link BuiltWorkbench.carrying} answers and its kernel describes apart, while {@link BuiltWorkbench.of} answers the first. It describes nothing and waits on nothing: a listed descriptor the build lacks is registered all the same, refused only by the copy's {@link BuiltWorkbench.ready}. Where it names the URL a 0field runs from, `running`, the registration is that 0field's own, which {@link BuiltWorkbench.ofRunning} answers by that URL; refused, naming it, where that URL marks another registration already, or where the same texts are registered already with other classes than it carries, so the mark would answer classes other than the running 0field's. That build alone names `release`, the release a release run built it as, which only then lets a range answer it ({@link BuiltWorkbench.answers}); refused, naming it, from any other build and at any other version than its workbench.jsonld names.\\n\\nA beside form hands, beside these, each class it inlines from another tree in `inlined`, by its origin IRI: its descriptor's text and how its relations are bound; in `bindings`, how the relations of each descriptor it carries are bound; and its `carrier`, which is attached to the copy registered, so each inlined class binds to that copy ({@link BuiltWorkbench.bind}), its module evaluated before this call or after. A relation is bound to the origin IRI of a class it inlines, or to null where the build shows it dropped. Refused, naming it, where an inlined class is named by no 0field IRI of a class, its descriptor is no text or its bindings no object, where `bindings` names a descriptor the build does not carry, where a relation is bound to a class the build does not inline, where the 0field's own build, naming `running`, hands any of them, and where the carrier is bound to another copy already. `from` settles the announcement of the beside form at that URL ({@link BuiltWorkbench.announce}), as registered or with the refusal this call throws.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"carried\",\n          \"type\": \"Carried\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"carrier\",\n      \"static\": true,\n      \"documentation\": \"A carrier for the classes one built bundle inlines from other trees, made by the module its build puts before every one of them, and handed to {@link BuiltWorkbench.use} with that bundle's registration.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"@id\": \"Carrier.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"carrying\",\n      \"static\": true,\n      \"documentation\": \"The copy a build registered that carries this very class object — the first of its workbench, or a copy of it with other class objects —; none where no registration carries it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"type\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"BuiltWorkbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"describeWith\",\n      \"static\": true,\n      \"documentation\": \"Hands the description of every copy to `describe`, called by the kernel of the 0field running from `running` at the end of its start: the copy that 0field's own build marked counts as described, its kernel having described it, and each other copy — registered before, in order, or later, as it registers — is described once, its outcome what {@link BuiltWorkbench.ready} settles to. A copy another 0field's URL marks is that 0field's kernel's to describe.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"describe\",\n          \"type\": \"(copy: BuiltWorkbench) => Promise<void>\"\n        },\n        {\n          \"name\": \"running\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"describedBeforePrograms\",\n      \"static\": true,\n      \"documentation\": \"Awaits, round by round, every beside form announced until then until it has registered or failed, and every copy whose description has begun — a copy registered while it waits among them — until it is {@link BuiltWorkbench.checked}, so none registered before programs begin is missed; from then on, the refusal of a copy registered later, and of a binding made later, is handed to `tell`, once per copy, its {@link BuiltWorkbench.ready} rejecting all the same. Answers the refusals of the copies it awaited and of each binding refused until then, one per copy, and the error of each announced form that failed, none where each copy was checked and no binding refused. A copy no kernel describes — in a habitat whose kernel takes none over — is not awaited.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"tell\",\n          \"type\": \"(error: unknown) => void\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"unknown\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"bind\",\n      \"documentation\": \"Binds `type`, the class object a module of its build evaluated, to the class it inlines from another tree by the origin IRI `iri`, as {@link Carrier.bind} hands it on: once its description is checked, the class is described by it at once ({@link SmartObject.described}); before, the walk checking it describes it. Raises nothing into the module evaluating it: the same class again changes nothing, and a binding refused — to a class it does not inline, to no SmartObject class, to one described already with other methods, to another class than the one bound already, or of a class whose descriptor the walk refused — rejects {@link BuiltWorkbench.ready}, is said once per copy, and is kept for the class ({@link SmartObject.refused}); one refused before programs begin is among the refusals that keep them from beginning.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"bindingOf\",\n      \"documentation\": \"How a relation the descriptor read at `at` names is bound: the class it inlines by that origin IRI, with its descriptor's text; null where its build shows the relation dropped, which only a use may be; undefined where its build binds it to nothing, so the walk resolves it as any relation.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"at\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"related\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"iri\",\n                \"type\": \"string\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"text\",\n                \"type\": \"string\"\n              }\n            ]\n          },\n          \"null\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"describeInlined\",\n      \"documentation\": \"Takes the description the walk checked, read at `at`, for the class it inlines by the origin IRI `iri`: describes the class bound already, refused, naming it, where that is no SmartObject class or one described already with other methods; and keeps it for the class to come otherwise, which {@link BuiltWorkbench.unbound} names until it binds.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"descriptor\",\n          \"type\": {\n            \"@id\": \"../descriptor/Descriptor.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"at\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"refuseInlined\",\n      \"documentation\": \"Keeps `reason`, why the walk refused the descriptor it carries for the class it inlines by the origin IRI `iri`, for that class: bound already or later, {@link SmartObject.methodsOf} raises it, as for a binding refused.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"reason\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"ofRunning\",\n      \"static\": true,\n      \"documentation\": \"The registration the 0field running from a URL marked as its own build's; none where none marked it. The mark is a cooperation among the modules of one realm, which share this registry, and draws no line against code running there: a module evaluated before the 0field's own module — where that 0field runs from source, its `registerOwnBuild` registering nothing — can mark that 0field's URL with any workbench, and its kernel then reads none of its own descriptors from the tree around it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"BuiltWorkbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The workbench a build registered that a 0field IRI names, by its `@id`: at no ref, at `latest`, or at its own version's tag, `v<version>`, or a range holding that version — the running 0field's own registration only where its build shows that release; none for any other ref, a branch, a sha or a data ref among them, and for an IRI of no registered workbench.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"BuiltWorkbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"answers\",\n      \"documentation\": \"Whether a 0field IRI names this copy: its `@id` at no ref, at `latest`, at its own version's tag, `v<version>`, or a range holding that version; not at any other ref, a branch, a sha or a data ref among them, nor where the IRI names a source or another workbench. A range names the running 0field's own registration only where its build shows the release of that version, as a release run built it: a version registered alone shows none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"files\",\n      \"readonly\": true,\n      \"documentation\": \"The texts its build carries, by their path within the workbench — its `workbench.jsonld` among them.\",\n      \"type\": \"ReadonlyMap<string, string>\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"checked\",\n      \"readonly\": true,\n      \"documentation\": \"Fulfilled once this copy's descriptor graph is checked — every class it lists with all it reaches, an inlined class not evaluated yet among them, from the texts it carries — and every class object bound until then is described; rejected with the refusal where one of them, or what it reaches, is refused, a listed descriptor the copy lacks among them. Evaluates no module. Pending until a kernel takes the description over, and in a habitat whose kernel takes none over.\",\n      \"type\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"unbound\",\n      \"readonly\": true,\n      \"documentation\": \"The origin IRIs of the inlined classes its checked graph reaches whose class objects are not bound yet.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"ready\",\n      \"readonly\": true,\n      \"documentation\": \"Fulfilled once the kernel described this copy's whole closure — every class it lists with all it reaches, each inlined class it reaches bound —; rejected with the refusal where one of them, or what it reaches, is refused, a listed descriptor the copy lacks and a binding refused among them; pending while an inlined class it reaches is not evaluated. A class's own closure may be described apart, as the kernel's `classOf` walks it, its own method entries may stand and the import of its module may have finished before this settles: none of them shows the copy ready. Pending until a kernel takes the description over, and in a habitat whose kernel takes none over — a browser's among them —, where it shows nothing ready.\",\n      \"type\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"classes\",\n      \"readonly\": true,\n      \"documentation\": \"The classes its build carries, by the path a type names within the workbench.\",\n      \"type\": \"ReadonlyMap<string, unknown>\"\n    }\n  ]\n}\n",
			"common/0field/workbench/Carrier.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Carrier.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiecxv4uas6p4fen64yfdrogpyye2q4z6igqsgr5ccdccxd6a7vavy\",\n  \"reads\": {\n    \"./BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\"\n  },\n  \"purpose\": \"let each class a build inlines from another tree reach the copy that build registers, whether its module is evaluated before that copy is registered or after.\",\n  \"intention\": \"one per built bundle, made by the module the build puts before every class it inlines ({@link BuiltWorkbench.carrier}) and handed to {@link BuiltWorkbench.use} with the registration; binds each class through {@link BuiltWorkbench.bind}.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\"\n  },\n  \"uses\": [\n    \"BuiltWorkbench.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"bind\",\n      \"documentation\": \"Binds the class an inlined module evaluated, by the origin IRI it has in the tree it comes from: kept until the copy is attached, bound to that copy from then on. The same class again changes nothing; another class for an IRI bound already is kept until then too, for the copy to refuse. Raises nothing into the module evaluating it; a binding the copy refuses is told as {@link BuiltWorkbench.bind} tells it.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"attach\",\n      \"documentation\": \"Attaches the copy {@link BuiltWorkbench.use} registered with this carrier, binding to it each class bound before, then each other class bound to an IRI bound already, which it refuses. The same copy again changes nothing; refused, naming both, for another copy once one is attached, so a carrier's classes bind to one copy alone.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"copy\",\n          \"type\": {\n            \"@id\": \"BuiltWorkbench.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"copy\",\n      \"readonly\": true,\n      \"documentation\": \"The copy it is attached to; none before {@link BuiltWorkbench.use} attaches one.\",\n      \"type\": {\n        \"types\": [\n          {\n            \"@id\": \"BuiltWorkbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/workbench/Described.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Described.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreihgj3qa7qup4gcjybtf4bpi65izod6so273lk33iuljrzcx7osrr4\",\n  \"reads\": {\n    \"../../file-system/git/bytes.ts\": \"bafkreihcrlyddadhfvl3oxhmxu5ybjpavqeiljcoagjirew3b32mixkxmu\",\n    \"../../file-system/git/objects/GitSnapshot.ts\": \"bafkreifozmqys344fh4j6lnf63ri72a2ohntegncumqbgbkeareg3jv3ge\",\n    \"../Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\"\n  },\n  \"purpose\": \"what one commit holds of a SmartObject — its descriptor and the files that descriptor names — is handed out only once every one of them is the file the descriptor names, read and checked as bytes.\",\n  \"intention\": \"reads through a {@link GitSnapshot}, so all of it comes from one commit's tree and the host's files stay out of it; reads Descriptor's format, and hashes with the habitat's `crypto.subtle`, over SHA-256 as Descriptor's CIDs name it.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"DescribedModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"commit\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"path\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"files\",\n            \"type\": \"{ [path: string]: string; }\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../Cid.descriptor.jsonld\",\n    \"../../file-system/git/objects/GitSnapshot.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"What a commit holds of the SmartObject whose descriptor lies at a path in it, once the descriptor and every file it names are read and each file matches the CID it names. The descriptor's `cid` names the file its `module` names — `X.ts` or `X.tsx` beside the descriptor, with or without a leading `./` — and `<Class>.ts` beside it where `module` is absent; its `reads` name files by paths relative to the descriptor, within the commit's tree. Each CID is a raw file's over SHA-256; spellings of one path name one file, under one CID.\\n\\nRefused, naming the path, where the path names no descriptor or the commit holds none there, where the descriptor is no UTF-8 JSON object of strings in Descriptor's format, where it names a path outside the commit's tree, a `module` outside its folder, one file under two CIDs or a file the commit lacks, and where a file holds other bytes than its CID names; refused with a TypeError, naming the path, where it names a symbolic link, and as the snapshot refuses a block on the way.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"snapshot\",\n          \"type\": {\n            \"@id\": \"../../file-system/git/objects/GitSnapshot.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"Described.descriptor.jsonld\"\n            }\n          ]\n        }\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"commit\",\n      \"readonly\": true,\n      \"documentation\": \"The commit it was read from, fixed as the bytes it holds are.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"path\",\n      \"readonly\": true,\n      \"documentation\": \"The descriptor's path in the commit's tree, fixed as the bytes it holds are.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"files\",\n      \"readonly\": true,\n      \"documentation\": \"Each file the descriptor names with the CID it was checked against, fixed as the bytes it holds are.\",\n      \"type\": \"{ readonly [path: string]: string }\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"descriptor\",\n      \"readonly\": true,\n      \"documentation\": \"The descriptor as the commit holds it, parsed anew on each read, so a change to what it hands out stays there.\",\n      \"type\": \"{ [key: string]: unknown }\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"file\",\n      \"documentation\": \"A copy of the checked bytes of a file the descriptor names, by its path in the commit's tree; none for another path.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"Uint8Array\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/workbench/MountedWorkbench.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"MountedWorkbench.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibq2qtsnm43bn7iuih63cscygqrle7sjn6obvezetdq6nqepixuly\",\n  \"reads\": {\n    \"../../file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"./BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\"\n  },\n  \"purpose\": \"let a running program's own types be what it names them by with no ref, from wherever it reads or writes, with its seedbank empty.\",\n  \"intention\": \"one is the folder a running program mounts as the tree of its own workbench, for the realm — the sibling of a {@link BuiltWorkbench}, pointing at a folder where that one holds carried texts. In Node, Deno and Bun the oField hook answers an IRI naming no ref of that workbench from the folder, so the storage, the kernel's classes and its fill read it there, and the fill counts it as held.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"@id\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../file-system/Entry.descriptor.jsonld\",\n    \"../OFieldIri.descriptor.jsonld\",\n    \"BuiltWorkbench.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"use\",\n      \"static\": true,\n      \"documentation\": \"Mounts the folder of a running program's own code as the tree of the workbench its `workbench.jsonld` names by its `@id`, called by the program as it loads, before its model is restored, with its own `import.meta.url`. Refused, naming both, where the folder does not hold the module at the URL it is handed; refused, naming it, where the folder holds no `workbench.jsonld` or one naming no workbench by a 0field IRI of its own, `0field://<namespace>/<Name>`, and where that workbench is mounted already at another folder; the same folder again leaves the first mount as it is.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"root\",\n          \"type\": \"Folder\"\n        },\n        {\n          \"name\": \"caller\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The workbench a program mounted that a 0field IRI names, by its `@id`, at no ref; none for any ref, `latest`, a tag and a range among them, which name releases, and for an IRI of no mounted workbench.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"MountedWorkbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"folder\",\n      \"readonly\": true,\n      \"documentation\": \"The folder its program mounted; none for one no program mounted, such as one restored from its model.\",\n      \"type\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/0field/workbench/Workbench.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Workbench.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../../file-system/git/GitModules.ts\": \"bafkreiauxyoq35lej5uf343wlidxfn3ozpnoi6idxbjv7heej76vyn5ufy\",\n    \"../../file-system/git/GitRepository.ts\": \"bafkreiab3veqvayctsn4dj6jxt76sfk5orkraab6h3gkobsbeykwxrzyna\",\n    \"../../file-system/git/objects/GitSnapshot.ts\": \"bafkreifozmqys344fh4j6lnf63ri72a2ohntegncumqbgbkeareg3jv3ge\",\n    \"../../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"./Described.ts\": \"bafkreihgj3qa7qup4gcjybtf4bpi65izod6so273lk33iuljrzcx7osrr4\",\n    \"./WorkbenchTools.ts\": \"bafkreiceekab7o4rl7nwfhwfvgzzxxtarff7lf3rh246jjpnoyxjoqsqpy\"\n  },\n  \"purpose\": \"say what stands under one SmartObject's name — its domain, in its own words — in one stored node that is also the dictionary its nodes name.\",\n  \"intention\": \"a workbench is all that stands under one name. Its model is what is stored — its `@id`, its own `@context`, the dictionary of its words, and the descriptors of its `classes`; the working tree it is read from on this host is no part of it, so a stored one has none. It is the {@link GitRepository} that reads that tree, and uses the {@link GitModules} of its submodules; it hands out what a commit of it holds of one SmartObject as {@link Described}, read through a {@link GitSnapshot} of its blocks; the oField hook asks it for its own working tree and a SmartObject's checkout, and a storage that realizes one for a persistence names it by an `@id`, so a model relates to it as to any SmartObject. `JsonLd` reads and writes it as the one node that carries its own `@context`. It is made, checked, upgraded, watched and carried by the {@link WorkbenchTools} a program registers, Core when it loads.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../../file-system/git/GitRepository.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      {\n        \"name\": \"WorkbenchModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"@id\",\n            \"optional\": true,\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"@context\",\n            \"optional\": true,\n            \"documentation\": \"The dictionary of its words: term definitions, as JSON-LD's `@context` holds them.\",\n            \"type\": \"{ [term: string]: Serializable; }\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"classes\",\n            \"optional\": true,\n            \"documentation\": \"The descriptors of its classes.\",\n            \"type\": {\n              \"members\": [\n                {\n                  \"kind\": \"property\",\n                  \"name\": \"set\",\n                  \"type\": \"string[]\"\n                }\n              ]\n            }\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"version\",\n            \"optional\": true,\n            \"documentation\": \"Its version, `X.Y.Z`, as Descriptor's Generator writes it: the last tag raised by the changesets of the commits since, so a released tree names the version of its tag.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"hooks\",\n            \"optional\": true,\n            \"documentation\": \"The module hooks a process puts on its chain before the program started from this workbench's tree begins: each the address of a module whose default export is built with the chain, read from the workbench's root.\",\n            \"type\": \"string[]\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"failures\",\n            \"optional\": true,\n            \"documentation\": \"How every program in a process started from its tree reports a failure.\",\n            \"type\": \"Failures\"\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"../../file-system/git/GitRepository.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../file-system/Entry.descriptor.jsonld\",\n    \"../../file-system/git/GitModules.descriptor.jsonld\",\n    \"../../file-system/git/objects/GitSnapshot.descriptor.jsonld\",\n    \"../Cid.descriptor.jsonld\",\n    \"Described.descriptor.jsonld\",\n    \"../descriptor/Descriptor.descriptor.jsonld\",\n    \"../OFieldIri.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": \"WorkbenchModel\",\n          \"optional\": true\n        },\n        {\n          \"name\": \"folder\",\n          \"type\": \"Folder\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"type\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"The IRI of the type of a workbench node.\",\n      \"type\": \"\\\"0field://metatrom-ag/Manu/Workbench\\\"\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"useTools\",\n      \"static\": true,\n      \"documentation\": \"Registers the tools {@link Workbench.create} and each workbench's `check`, `upgrade`, `watch`, `carry` and `readToken` delegate to; called by Core when it loads.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"tools\",\n          \"type\": \"WorkbenchTools\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"create\",\n      \"static\": true,\n      \"documentation\": \"A new workbench named `name`, from a template where one is named, made by the registered tools; the lines they report.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"template\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"at\",\n      \"static\": true,\n      \"documentation\": \"The workbench at a folder, named by `id` where a persistence restores it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"folder\",\n          \"type\": \"Folder\"\n        },\n        {\n          \"name\": \"id\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"Workbench.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"stored\",\n      \"static\": true,\n      \"documentation\": \"The address of the file a workbench named by an `@id` is stored in: `workbench.jsonld` in the root that `@id` names.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"descriptorPaths\",\n      \"static\": true,\n      \"documentation\": \"The descriptor paths a `workbench.jsonld` lists in `classes`, read from its raw JSON value: none where it lists none; refused with `refusal` where it is anything but a list of strings.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"classes\",\n          \"type\": \"unknown\"\n        },\n        {\n          \"name\": \"refusal\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"above\",\n      \"static\": true,\n      \"documentation\": \"The repository of the nearest `.gitmodules` or `.git` at or above a folder, so a dependency answers from its own, as git's recursive submodules do.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"folder\",\n          \"type\": {\n            \"types\": [\n              \"Folder\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"Workbench.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"own\",\n      \"documentation\": \"Its own working tree, at whatever its HEAD names — a branch or a detached sha — where a SmartObject is the one it {@link Workbench.names}; none for another.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"names\",\n      \"documentation\": \"Whether this repository is the one a SmartObject, `<namespace>/<Name>`, names: by the `@id` of its root's `workbench.jsonld`, or, where that names none, by its `origin` remote.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"branch\",\n      \"documentation\": \"The branch of a SmartObject's one checkout; none where it has none, refused where it has several, so a ref is named.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"checkout\",\n      \"documentation\": \"The checkout of a SmartObject's branch: its own working tree for its own SmartObject on the branch checked out here, elsewhere `dependencies/<namespace>/<Name>/<branch>/` where git lists it — as a submodule in `.gitmodules`, or as one of this repository's worktrees, which is how its own hidden refs are checked out; none where git lists it neither.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"branch\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"version\",\n      \"readonly\": true,\n      \"documentation\": \"Its version: the one its model names, otherwise the one its root's `workbench.jsonld` names, as Descriptor's Generator writes it; none where neither names one as text, and refused, as its working tree is, where its model names none and it has no tree on this host.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"hooks\",\n      \"readonly\": true,\n      \"documentation\": \"The module hooks its model names, otherwise those its root's `workbench.jsonld` names; none where neither does. Refused, naming the file, where they are no list of addresses.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"failures\",\n      \"readonly\": true,\n      \"documentation\": \"How every program in a process started from its tree reports a failed start or stop: as its model names it, otherwise as its root's `workbench.jsonld` does; `causes` where neither names it. Refused, naming the value and the file, where it is neither `causes` nor `stacks`.\",\n      \"type\": \"Failures\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"described\",\n      \"documentation\": \"What a commit of this repository holds of the SmartObject whose descriptor lies at a path in its tree — the descriptor and the files it names, each checked — read from its blocks alone. Refused as {@link Described.read} refuses, and, naming the repository, where it has no git dir.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"commit\",\n          \"type\": {\n            \"@id\": \"../Cid.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"descriptor\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"Described.descriptor.jsonld\"\n            }\n          ]\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"check\",\n      \"documentation\": \"The lines the registered tools report checking it.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"upgrade\",\n      \"documentation\": \"The lines the registered tools report upgrading it to what `uri` names.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"uri\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"watch\",\n      \"documentation\": \"Watches it, through the registered tools.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"carry\",\n      \"documentation\": \"Carries the newest `0field.js`, or the one `ref` names, into it through the registered tools; what they carried.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"readToken\",\n      \"documentation\": \"What the registered tools answer for the read token `token`, passed on to them.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"token\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"id\",\n      \"readonly\": true,\n      \"documentation\": \"The SmartObject this repository develops, `<namespace>/<Name>`: the one the URL of its `origin` remote names; where that names none — no origin, a path as `git clone <path>` writes it, or a `file://` URL — the one the `@id` of its root's `workbench.jsonld` names in oField; none where neither names one. Refused, naming that file, where the origin names none and the file is no JSON object.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"originId\",\n      \"readonly\": true,\n      \"documentation\": \"The SmartObject the URL of its `origin` remote names, `<namespace>/<Name>`, whatever its root's `workbench.jsonld` holds; none where it has no origin, or one on this host — a path as `git clone <path>` writes it, or a `file://` URL.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/View.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"View.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreidnpwgg46mi6uzgifsbd2qdublcuntoldhdjgoqfeksi2sifufboe\",\n  \"reads\": {\n    \"../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"./lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"./persistence/relations/Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\",\n    \"./persistence/relations/Relation.ts\": \"bafkreiap3gr7lfsmtlvd2su56dvd2e27gccytl7naejljpwj3tum4jpcnq\",\n    \"./persistence/relations/RelationList.ts\": \"bafkreict6hvr2fiaswg7z6ibiwv43k5rjxd7rsozbh3twgxyznju4i7y7u\"\n  },\n  \"purpose\": \"express a SmartObject, graphically or not.\",\n  \"intention\": \"how a habitat shows one SmartObject — in Node through a terminal, in a browser as an element — each with its own kind of view and rendering, and as many views of one SmartObject as it needs, a list item showing its name, a detail view more; offers that SmartObject's methods and model as its own, and hears each change to it. Holds the object it shows as a {@link Relation}, so it is stored and restored like any link, through whatever restored the view; asks its subclass for the object's class, which a type argument does not carry at runtime. Tells whoever finds a view by its description — Cli's commands among them — what it shows and offers, through the {@link Description} it declares for that.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"@id\",\n            \"optional\": true,\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"object\",\n            \"optional\": true,\n            \"type\": {\n              \"members\": [\n                {\n                  \"kind\": \"property\",\n                  \"name\": \"relation\",\n                  \"type\": \"string\"\n                }\n              ]\n            }\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"persistence/relations/Relation.descriptor.jsonld\",\n    \"persistence/relations/RelationList.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"type\",\n      \"readonly\": true,\n      \"documentation\": \"The class of the SmartObject it shows, named beside the type argument: `readonly type = Store`.\",\n      \"type\": \"Class<T>\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"object\",\n      \"readonly\": true,\n      \"documentation\": \"The link to the SmartObject it shows, where its model holds one; it restores through whatever restored the view.\",\n      \"type\": {\n        \"types\": [\n          \"Relation<T>\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"smartObject\",\n      \"readonly\": true,\n      \"documentation\": \"The SmartObject it shows, in memory; none before it shows one.\",\n      \"type\": {\n        \"types\": [\n          \"T\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"show\",\n      \"documentation\": \"Shows `object`, linking to it where its model names an `@id`; one naming none is held in memory alone, and no link is kept. From now on it hears each change to `object`, and no more to the one it showed before.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": \"T\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"restored\",\n      \"documentation\": \"Restores the SmartObject it links to before the restore resolves, so a passed-through method calls it at once, and hears its changes; refused where it is of another class than {@link View.type}.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"changed\",\n      \"documentation\": \"Does nothing, until a view overrides it; called at once with the keys of the shown object's model that changed.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"keys\",\n          \"type\": {\n            \"elementType\": \"string\"\n          }\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"shownBy\",\n      \"static\": true,\n      \"documentation\": \"The description of the object a view's description shows, the first type argument its `extends` passes; none where it passes no SmartObject.\",\n      \"typeParameters\": \"M extends Member\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"view\",\n          \"type\": \"Description<M>\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              \"Description<M>\",\n              \"undefined\"\n            ]\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"methodOf\",\n      \"static\": true,\n      \"documentation\": \"The method a view's description offers under a `name`: its own, or the shown object's it passes through; none where it offers none.\",\n      \"typeParameters\": \"M extends Member\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"view\",\n          \"type\": \"Description<M>\"\n        },\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              \"M\",\n              \"undefined\"\n            ]\n          }\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"common/file-system/Entry.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Entry.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n  \"reads\": {\n    \"../graphs/RootedTreeNode.ts\": \"bafkreigcv7rrvw5pnqt47c3dzvjhxkzoau5rtsbmxt4ymqftnbcowptfii\",\n    \"./File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"./Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\"\n  },\n  \"purpose\": \"name what a store holds, whatever holds the store.\",\n  \"intention\": \"a node of the file system's rooted tree — a {@link File} or a {@link Folder}, siblings, so neither has to fake a promise of the other; each habitat realizes reading them.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../graphs/RootedTreeNode.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      {\n        \"@id\": \"Entry.descriptor.jsonld\"\n      },\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"path\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"../graphs/RootedTreeNode.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"path\",\n      \"readonly\": true,\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"exists\",\n      \"readonly\": true,\n      \"type\": \"boolean\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"parent\",\n      \"readonly\": true,\n      \"type\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"is\",\n      \"documentation\": \"Whether another entry has the same path, which makes it the same node.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"other\",\n          \"type\": {\n            \"@id\": \"Entry.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"at\",\n      \"documentation\": \"The {@link Folder} at an absolute path, of this entry's own realization — on another drive as well, where the host has drives.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"Folder\"\n    }\n  ]\n}\n",
			"common/file-system/git/GitConfig.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitConfig.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreif33oo4wgn25p5wid3mq3fu2ihqelzowixuwwmpotpjdrbtb2vz6u\",\n  \"reads\": {\n    \"../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\"\n  },\n  \"purpose\": \"make a Git config file's sections and values available as a model.\",\n  \"intention\": \"{@link GitModules}, {@link GitRepository} and {@link GitRefs} use it to read `.gitmodules`, `.git/config` and the common dir's config; callers can limit which sections and keys it accepts.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"{ [section: string]: { [key: string]: string } }\"\n    ]\n  },\n  \"uses\": [\n    \"../Entry.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"file\",\n          \"type\": \"File\"\n        },\n        {\n          \"name\": \"refuses\",\n          \"type\": \"Refuses\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"objectFormat\",\n      \"readonly\": true,\n      \"documentation\": \"The object format the config declares: `extensions.objectformat`, `sha1` where it names none. This getter does not validate whether git accepts the repository's format version.\",\n      \"type\": \"string\"\n    }\n  ]\n}\n",
			"common/file-system/git/GitModules.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitModules.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiauxyoq35lej5uf343wlidxfn3ozpnoi6idxbjv7heej76vyn5ufy\",\n  \"reads\": {\n    \"../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"./GitConfig.ts\": \"bafkreif33oo4wgn25p5wid3mq3fu2ihqelzowixuwwmpotpjdrbtb2vz6u\"\n  },\n  \"purpose\": \"keep what a tree's `.gitmodules` says it takes from other trees.\",\n  \"intention\": \"git's own file, read as {@link GitConfig}; a `Workbench` asks it which dependency sits at which path.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"{ [name: string]: Submodule }\"\n    ]\n  },\n  \"uses\": [\n    \"../Entry.descriptor.jsonld\",\n    \"GitConfig.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"file\",\n          \"type\": \"File\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"paths\",\n      \"readonly\": true,\n      \"documentation\": \"The path of each submodule that names one.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/GitNotes.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitNotes.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigzytjf7mqs732kfzr5ph532bs2uojrvmexutgv6f3lo2jymuqzmq\",\n  \"reads\": {\n    \"../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"./objects/GitSnapshot.ts\": \"bafkreifozmqys344fh4j6lnf63ri72a2ohntegncumqbgbkeareg3jv3ge\"\n  },\n  \"purpose\": \"find the note of a commit in a notes tree, whether git has fanned the tree out or not.\",\n  \"intention\": \"uses a {@link Folder} of a notes ref's tree, or a {@link GitSnapshot} of the ref's commit: a note is named by its commit's sha, and git splits that name into leading two-character folders, to any depth, as the tree grows. A storage of a notes ref asks it for the path of a note, and for the sha a path names; a reader holding a notes ref's commit, metatrom-ag/GitNotes among them, for the note itself.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"path\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../Entry.descriptor.jsonld\",\n    \"objects/GitSnapshot.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"folder\",\n          \"type\": \"Folder\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"held\",\n      \"static\": true,\n      \"documentation\": \"Whether a ref holds notes, as git's `refs/notes/` does.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"names\",\n      \"static\": true,\n      \"documentation\": \"Whether a name is a note's: a commit's sha in full, SHA-1 or SHA-256, as git writes it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"pathOf\",\n      \"documentation\": \"The path of the note named by a sha: where it stands, flat or fanned out to whatever depth; where there is none, where a new one goes — as deep as the notes already there are fanned out, flat in a tree with no fan-out.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"sha\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"The bytes of the note a commit's sha names in a notes ref's commit, flat or fanned out to whatever depth, as `git notes show` gives them, its sha in either case; a note kept at several depths joined as git joins them; none where the commit has no note, or where the sha is no commit's full sha, which names no note. Refused as the snapshot refuses a block on the way, a missing or a damaged one among them.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"snapshot\",\n          \"type\": {\n            \"@id\": \"objects/GitSnapshot.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"sha\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              \"Uint8Array\",\n              \"undefined\"\n            ]\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"shaOf\",\n      \"static\": true,\n      \"documentation\": \"The sha a path below the tree names, its folders joined to the file's name; none for a path that is no note's, a fan-out folder being no note.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"common/file-system/git/GitRepository.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitRepository.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiab3veqvayctsn4dj6jxt76sfk5orkraab6h3gkobsbeykwxrzyna\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"./GitConfig.ts\": \"bafkreif33oo4wgn25p5wid3mq3fu2ihqelzowixuwwmpotpjdrbtb2vz6u\",\n    \"./blocks/GitBlocks.ts\": \"bafkreifo7ckhoe5cqltgpwaduoikai7ksab2muapg5xssfmphnc3tiz6jq\",\n    \"./objects/GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\",\n    \"./objects/GitTag.ts\": \"bafkreiaunmllpxkchptbvg37ibige4wwaadimfhdwyrdtmysx4ml6rrfxa\",\n    \"./refs/GitRefs.ts\": \"bafkreigdtplve34hipkhjutissblgjcd76bfnzugusgxibclbfvq62n6jm\"\n  },\n  \"purpose\": \"read what git keeps for one working tree.\",\n  \"intention\": \"reads git's own layout, as its documentation describes it, the common dir's config as {@link GitConfig}, the refs as {@link GitRefs} and the objects as {@link GitBlocks}, following a tag as {@link GitObject} and {@link GitTag} read it. It uses the {@link Folder} it sits in, which a subclass kept apart from any tree may lack.\",\n  \"extends\": {\n    \"expression\": \"SmartObject.Class\",\n    \"typeArguments\": [\n      \"TModel\"\n    ]\n  },\n  \"uses\": [\n    \"../../0field/Cid.descriptor.jsonld\",\n    \"../Entry.descriptor.jsonld\",\n    \"../../0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"blocks/GitBlocks.descriptor.jsonld\",\n    \"GitConfig.descriptor.jsonld\",\n    \"objects/GitObject.descriptor.jsonld\",\n    \"objects/GitTag.descriptor.jsonld\",\n    \"refs/GitRefs.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"folder\",\n          \"type\": {\n            \"types\": [\n              \"Folder\",\n              \"undefined\"\n            ]\n          }\n        },\n        {\n          \"name\": \"model\",\n          \"type\": \"TModel\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"path\",\n      \"readonly\": true,\n      \"documentation\": \"The path of the working tree's folder.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"head\",\n      \"readonly\": true,\n      \"documentation\": \"The branch checked out here, even one not yet born, or the sha HEAD names where it names no branch — detached, or a symbolic ref outside `refs/heads/` — none without a HEAD, or where that ref is not yet born. Refused, as {@link GitRefs} refuses it, where HEAD holds nothing git reads, and, as {@link refs} is, at the limits of this reader, which git reads past.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"refs\",\n      \"readonly\": true,\n      \"documentation\": \"The refs this working tree sees, as {@link GitRefs} reads them; none without a git dir. Refused at the limits of this reader, which say nothing of the repository's validity: a reftable or SHA-256 repository, and a common dir's config {@link GitConfig} does not read.\",\n      \"type\": {\n        \"types\": [\n          {\n            \"@id\": \"refs/GitRefs.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"blocks\",\n      \"readonly\": true,\n      \"documentation\": \"The common dir's loose objects, as a store of the blocks they address, each checked before it is handed out; none without a git dir.\",\n      \"type\": {\n        \"types\": [\n          {\n            \"@id\": \"blocks/GitBlocks.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"peel\",\n      \"documentation\": \"The commit a ref names by its full name, as {@link GitRefs} resolves it: a commit as it is, an annotated tag followed, tag by tag, to the commit it ends at; none where no ref holds the name, or without a git dir. Refused as {@link GitRefs} refuses a name, a short one among them, and as {@link blocks} refuses a block on the way — a block missing there among them; refused with a TypeError, naming the ref and the object, where the chain ends at a tree or a blob.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"ref\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              {\n                \"@id\": \"../../0field/Cid.descriptor.jsonld\"\n              },\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"pointer\",\n      \"readonly\": true,\n      \"documentation\": \"The git dir a `.git` file names, as git wrote it; none where `.git` is a folder or missing.\",\n      \"type\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"remote\",\n      \"documentation\": \"The URL of a remote, as the common dir's config names it; none where it names none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"worktrees\",\n      \"readonly\": true,\n      \"documentation\": \"The worktrees the common dir keeps a record of — `<common dir>/worktrees/<name>/gitdir` — each by its record's name and the path git wrote for it, its `/.git` dropped.\",\n      \"type\": {\n        \"elementType\": {\n          \"members\": [\n            {\n              \"kind\": \"property\",\n              \"name\": \"name\",\n              \"type\": \"string\"\n            },\n            {\n              \"kind\": \"property\",\n              \"name\": \"path\",\n              \"type\": \"string\"\n            }\n          ]\n        }\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"commonDir\",\n      \"readonly\": true,\n      \"documentation\": \"The common dir, which a worktree's git dir names in `commondir`, and is the git dir itself elsewhere; none without one.\",\n      \"type\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"gitDir\",\n      \"readonly\": true,\n      \"documentation\": \"The git dir: `.git` itself where it is a folder, the one a `.git` file names, none where there is neither.\",\n      \"type\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/Zlib.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Zlib.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreihhmjc43z7jcepwbec2vfvpifl6vn3ks4u7jwaud5t4eobpwndjpq\",\n  \"reads\": {},\n  \"purpose\": \"git's zlib streams are read and written the same way wherever git's objects are.\",\n  \"intention\": \"inflates with the habitat's `DecompressionStream` and deflates with its `CompressionStream`; its readers — `GitBlocks` for loose objects, `GitPack` for packed ones — set the bound and name each fault in their own terms.\\n\\n@see https://www.rfc-editor.org/rfc/rfc1950\",\n  \"extends\": {\n    \"expression\": \"SmartObject\"\n  },\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"inflate\",\n      \"static\": true,\n      \"documentation\": \"The bytes a zlib stream inflates to, its input fed in slices of 4 KiB as the output is read. After each piece of output, `watch` sees every piece so far and their length, and stops the stream by throwing where a bound is passed: the stream is cancelled and what it threw rises. Where the stream itself fails — no zlib stream, bytes after its end, a cut — `broken` names the fault from the host's message. The host's failure to inflate at all, such as a habitat without `DecompressionStream`, rises as it raised it.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"stream\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"watch\",\n          \"type\": \"(pieces: readonly Uint8Array[], length: number) => void\"\n        },\n        {\n          \"name\": \"broken\",\n          \"type\": \"(message: string) => Error\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"Uint8Array\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"deflate\",\n      \"static\": true,\n      \"documentation\": \"The zlib stream of bytes, as git reads a loose object. The host's failure to deflate at all rises as it raised it.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"bytes\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"Uint8Array\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"endsInAdler32\",\n      \"static\": true,\n      \"documentation\": \"Whether a zlib stream ends in the Adler-32 of what it inflated to. Checked here in every habitat, as Deno's `DecompressionStream` hands out a stream cut in its Adler-32 as whole.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"stream\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"inflated\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    }\n  ]\n}\n",
			"common/file-system/git/blocks/GitBlocks.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitBlocks.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreifo7ckhoe5cqltgpwaduoikai7ksab2muapg5xssfmphnc3tiz6jq\",\n  \"reads\": {\n    \"../../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../../../persistence/ContentAddressed.ts\": \"bafkreid2ci3t2adfoxhl6b66xrwvcftpamouloksedoj7fbgdwpqzmpij4\",\n    \"../../../persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"../../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../Zlib.ts\": \"bafkreihhmjc43z7jcepwbec2vfvpifl6vn3ks4u7jwaud5t4eobpwndjpq\",\n    \"../objects/GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\"\n  },\n  \"purpose\": \"the objects a git repository holds loose are read as the blocks their ids address, each checked before it is handed out.\",\n  \"intention\": \"realizes {@link ContentAddressed} over the `objects` folder of a git dir, its loose objects as gitformat-loose lays them out, inflated through {@link Zlib}; reads each block through {@link GitObject}, so only one that matches its {@link Cid} leaves.\\n\\n@see https://git-scm.com/docs/gitformat-loose\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"path\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"../../Entry.descriptor.jsonld\",\n    \"../objects/GitObject.descriptor.jsonld\",\n    \"../Zlib.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"objects\",\n          \"type\": \"Folder\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"location\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"A CID of another codec than `git-raw` is refused as missing: a git repository holds no such block.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"Uint8Array\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"getSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"Uint8Array\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"hasSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"list\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"listSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realizes\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"_location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realized\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"SmartObject\",\n      \"system\": true\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitCommit.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitCommit.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreicfwzxw4y7xw2wabrnhji22r5xplffs55hdfo3lkwzgb3muteebsa\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"./GitHeaders.ts\": \"bafkreicl4glmnqayy2erawflhljcc4imohtpa5c6ihhtplasblkl7i3d5q\",\n    \"./GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\"\n  },\n  \"purpose\": \"a commit is read as git wrote it, and refused where git's own check refuses its structure.\",\n  \"intention\": \"extends {@link GitHeaders}; uses {@link GitObject}.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"GitHeaders.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"GitHeaders.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"GitObject.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"fields\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"tree\",\n                \"type\": {\n                  \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"parents\",\n                \"type\": {\n                  \"elementType\": {\n                    \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n                  }\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"author\",\n                \"type\": \"GitIdentity\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"committer\",\n                \"type\": \"GitIdentity\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"headers\",\n                \"type\": {\n                  \"elementType\": \"GitHeader\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"message\",\n                \"type\": {\n                  \"types\": [\n                    \"Uint8Array\",\n                    \"undefined\"\n                  ]\n                }\n              }\n            ]\n          }\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The commit a git object holds: `tree`, any `parent`, one `author` and `committer`, in this order, then any further header, an empty line and the message. Refused, naming the fault, where the object is no commit, where git does not read it, and where `git fsck --strict` reports an error of its own: a missing or second author, a missing committer, an identity git does not write, a NUL in a header or the message, a header without its newline. Refused besides, as a limit of these fields and no fault git finds: a continuation line of the committer, the seconds led by more than one space, a header line without a space.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"GitCommit.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"tree\",\n      \"readonly\": true,\n      \"documentation\": \"The tree the commit records.\",\n      \"type\": {\n        \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"parents\",\n      \"readonly\": true,\n      \"documentation\": \"The commits it follows, in their order; none for a root commit.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"author\",\n      \"readonly\": true,\n      \"documentation\": \"Who wrote the change, and when.\",\n      \"type\": \"GitIdentity\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"committer\",\n      \"readonly\": true,\n      \"documentation\": \"Who committed it, and when.\",\n      \"type\": \"GitIdentity\"\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitHeaders.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitHeaders.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreicl4glmnqayy2erawflhljcc4imohtpa5c6ihhtplasblkl7i3d5q\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\"\n  },\n  \"purpose\": \"a commit's or an annotated tag's raw names, header values and message are read as git wrote them, byte for byte, an object id as the object it names, and refused where git's own check refuses how they are written, or where their bytes have no place in these fields.\",\n  \"intention\": \"the base `GitCommit` and `GitTag` extend; hands out the addresses it reads as a {@link Cid}.\\n\\n@see https://git-scm.com/docs/gitformat-signature\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"cid\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"headers\",\n          \"type\": {\n            \"elementType\": \"GitHeader\"\n          }\n        },\n        {\n          \"name\": \"message\",\n          \"type\": {\n            \"types\": [\n              \"Uint8Array\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"visibility\": \"protected\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"address\",\n      \"readonly\": true,\n      \"documentation\": \"The address the object was read by.\",\n      \"type\": {\n        \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"headers\",\n      \"readonly\": true,\n      \"documentation\": \"The header lines after the ones the class reads, in their order — `encoding`, `gpgsig`, `mergetag` and any git does not know — each value with its continuation lines joined by a newline, the space that led each dropped. A commit's signature is its `gpgsig` header, as written.\",\n      \"type\": {\n        \"elementType\": \"GitHeader\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"message\",\n      \"readonly\": true,\n      \"documentation\": \"The bytes after the empty line that ends the headers; none where the object holds no empty line. A tag's signature is the end of its message, as written.\",\n      \"type\": {\n        \"types\": [\n          \"Uint8Array\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitObject.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitObject.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../bytes.ts\": \"bafkreihcrlyddadhfvl3oxhmxu5ybjpavqeiljcoagjirew3b32mixkxmu\"\n  },\n  \"purpose\": \"a git object is read from a block only where the block's SHA-1 is its address's digest and the block is framed as git frames an object.\",\n  \"intention\": \"reads git's object format, as gitformat-loose describes it, from the bytes a block holds under a {@link Cid} of codec `git-raw` over `sha1`, the address the git object id is; it uses the habitat's `crypto.subtle`, which hashes the same in Node, Deno, Bun and a browser, and compares the digest through `../bytes.ts`.\\n\\n@see https://git-scm.com/docs/gitformat-loose\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"type\",\n            \"type\": \"GitObjectType\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"cid\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"type\",\n          \"type\": \"GitObjectType\"\n        },\n        {\n          \"name\": \"address\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"block\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"payloadStart\",\n          \"type\": \"number\"\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"The object a block's bytes hold — `<type> <length>\\\\0<payload>`, uncompressed — once their SHA-1 is the digest of the address they were asked for by. Refused, naming the fault, where the address is no git object's, where the bytes do not match it, and where they hold no git object: a type outside blob, tree, commit and tag, a length written otherwise than git writes it, or one the payload does not have.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"bytes\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"address\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"GitObject.descriptor.jsonld\"\n            }\n          ]\n        }\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"type\",\n      \"readonly\": true,\n      \"documentation\": \"The object's type, as its header names it.\",\n      \"type\": \"GitObjectType\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"address\",\n      \"readonly\": true,\n      \"documentation\": \"The address the object was read by and matches.\",\n      \"type\": {\n        \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"payload\",\n      \"readonly\": true,\n      \"documentation\": \"The bytes after the header — a blob's content, a tree's entries, a commit's or a tag's text — a copy of their own.\",\n      \"type\": \"Uint8Array\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"block\",\n      \"readonly\": true,\n      \"documentation\": \"The block the object was read from — `<type> <length>\\\\0<payload>`, as git frames it — a copy of its own.\",\n      \"type\": \"Uint8Array\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"types\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"The types a git object has, as its header names them.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitSnapshot.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitSnapshot.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreifozmqys344fh4j6lnf63ri72a2ohntegncumqbgbkeareg3jv3ge\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../../../persistence/ContentAddressed.ts\": \"bafkreid2ci3t2adfoxhl6b66xrwvcftpamouloksedoj7fbgdwpqzmpij4\",\n    \"../../../persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"./GitCommit.ts\": \"bafkreicfwzxw4y7xw2wabrnhji22r5xplffs55hdfo3lkwzgb3muteebsa\",\n    \"./GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\",\n    \"./GitTree.ts\": \"bafkreigc42tg3ssjt3jmtcbp24qkk3wvh3cqcq4gwbbvyk2f777zxtyjay\"\n  },\n  \"purpose\": \"the files one commit holds are read by their paths, each the object its tree names, and only the blocks on the path asked are read.\",\n  \"intention\": \"uses a {@link ContentAddressed} store, which hands out only blocks matching their addresses, and reads them through {@link GitObject}, {@link GitCommit} and {@link GitTree}; whoever holds the commit's address hands it in, as `Workbench.described` does.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"commit\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"GitCommit.descriptor.jsonld\",\n    \"GitObject.descriptor.jsonld\",\n    \"GitTree.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"store\",\n          \"type\": \"ContentAddressed\"\n        },\n        {\n          \"name\": \"commit\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"commit\",\n      \"readonly\": true,\n      \"documentation\": \"The commit it reads, fixed at its construction, so what it reports is what it reads.\",\n      \"type\": \"string\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"entries\",\n      \"documentation\": \"The entries of the tree at a path — `''` for the root, names joined by `/` — or none where the commit's tree names no tree there. Refused as the store refuses a block on the way, and with a TypeError, naming the object, where an object on the way is of another type than what names it: the commit's address, the commit's tree, an entry's mode.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              {\n                \"elementType\": \"GitTreeEntry\"\n              },\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"file\",\n      \"documentation\": \"The bytes of the regular file at a path, names joined by `/`, or none where the commit's tree names no file there — a tree or a submodule's commit among them. Refused as {@link GitSnapshot.entries} refuses its folder, and with a TypeError, naming the path, where its entry is a symbolic link or names an object that is no blob.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              \"Uint8Array\",\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitTag.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitTag.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiaunmllpxkchptbvg37ibige4wwaadimfhdwyrdtmysx4ml6rrfxa\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"./GitHeaders.ts\": \"bafkreicl4glmnqayy2erawflhljcc4imohtpa5c6ihhtplasblkl7i3d5q\",\n    \"./GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\"\n  },\n  \"purpose\": \"an annotated tag is read as git wrote it, and refused where git's own check refuses its structure.\",\n  \"intention\": \"extends {@link GitHeaders}; uses {@link GitObject}.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"GitHeaders.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"GitHeaders.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"GitObject.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"fields\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"object\",\n                \"type\": {\n                  \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"type\",\n                \"type\": \"GitObjectType\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"name\",\n                \"type\": \"Uint8Array\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"tagger\",\n                \"type\": {\n                  \"types\": [\n                    \"GitIdentity\",\n                    \"undefined\"\n                  ]\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"headers\",\n                \"type\": {\n                  \"elementType\": \"GitHeader\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"message\",\n                \"type\": {\n                  \"types\": [\n                    \"Uint8Array\",\n                    \"undefined\"\n                  ]\n                }\n              }\n            ]\n          }\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The tag a git object holds: `object`, `type` and `tag`, in this order, an optional `tagger`, then any further header, an empty line and the message. Refused, naming the fault, where the object is no tag, where git does not read it, and where `git fsck --strict` reports an error of its own: a tagger git does not write, a NUL in a header, a header without its newline, a continued tagger name. Refused besides, as a limit of these fields and no fault git finds: a continuation line of the tag's name, whose first line alone git reads, or of its tagger after the time zone, the seconds led by more than one space, a header line without a space. A tag without a tagger, with an empty name or one no ref may take, is read, as git reads it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"GitTag.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"object\",\n      \"readonly\": true,\n      \"documentation\": \"The object the tag names; a tag it names is named by its address, as any object.\",\n      \"type\": {\n        \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"type\",\n      \"readonly\": true,\n      \"documentation\": \"The type the tag says its object is.\",\n      \"type\": \"GitObjectType\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"documentation\": \"The tag's name, as its `tag` header holds it.\",\n      \"type\": \"Uint8Array\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"tagger\",\n      \"readonly\": true,\n      \"documentation\": \"Who tagged it, and when; none in a tag git wrote before it wrote a tagger.\",\n      \"type\": {\n        \"types\": [\n          \"GitIdentity\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/objects/GitTree.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitTree.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigc42tg3ssjt3jmtcbp24qkk3wvh3cqcq4gwbbvyk2f777zxtyjay\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"./GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\"\n  },\n  \"purpose\": \"a tree's entries are read as git wrote them, and a tree git's own check refuses for its structure is refused.\",\n  \"intention\": \"uses {@link GitObject}; hands each entry's address out as a {@link Cid}. Its name checks stop at `.`, `..`, `.git` and a symbolic link `.gitmodules`, each spelled in ASCII: no check of a whole checkout's.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"cid\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"GitObject.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"entries\",\n          \"type\": {\n            \"elementType\": {\n              \"members\": [\n                {\n                  \"kind\": \"property\",\n                  \"name\": \"mode\",\n                  \"type\": \"string\"\n                },\n                {\n                  \"kind\": \"property\",\n                  \"name\": \"name\",\n                  \"type\": \"Uint8Array\"\n                },\n                {\n                  \"kind\": \"property\",\n                  \"name\": \"cid\",\n                  \"type\": \"string\"\n                }\n              ]\n            }\n          }\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The tree a git object holds. Refused, naming the fault, where the object is no tree, where git does not read it — a mode without its space or not octal, an empty name, a name or an id cut short — and where `git fsck --strict` reports an error of its own: a mode led by a zero, a name holding `/`, a name twice, entries out of git's order, a name `.`, `..` or `.git` and a symbolic link `.gitmodules`, their ASCII letters in either case, the null id. A mode git does not write is read as written, as fsck only warns of it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"object\",\n          \"type\": {\n            \"@id\": \"GitObject.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"GitTree.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"address\",\n      \"readonly\": true,\n      \"documentation\": \"The address the tree was read by.\",\n      \"type\": {\n        \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"entries\",\n      \"readonly\": true,\n      \"documentation\": \"The tree's entries in the order it holds them, which is git's order — each its mode, its name and the object it names — each a copy of its own.\",\n      \"type\": {\n        \"elementType\": \"GitTreeEntry\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"objectType\",\n      \"static\": true,\n      \"documentation\": \"The type of the object an entry of a mode names, as git's `object_type` reads it: a tree, a submodule's commit, otherwise a blob.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"mode\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"'tree'\",\n          \"'commit'\",\n          \"'blob'\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"isSymbolicLink\",\n      \"static\": true,\n      \"documentation\": \"Whether an entry of a mode is a symbolic link, as git's `S_ISLNK` reads it: a blob holding the link's target.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"mode\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    }\n  ]\n}\n",
			"common/file-system/git/packs/GitPack.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitPack.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibcajveotl5vtd74qne5g3sveujbbtlvejmjlv4f2zve3sl4q7lny\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../Zlib.ts\": \"bafkreihhmjc43z7jcepwbec2vfvpifl6vn3ks4u7jwaud5t4eobpwndjpq\",\n    \"../bytes.ts\": \"bafkreihcrlyddadhfvl3oxhmxu5ybjpavqeiljcoagjirew3b32mixkxmu\",\n    \"../objects/GitObject.ts\": \"bafkreib47xikzgpqg6smlwkzdildycereuh4c5u6da7l6uclz625c7o2iu\",\n    \"./GitPackIndex.ts\": \"bafkreieyrj4iizeagf6bj4xgvzcjjhmusvx4wttpeqpbxaarld7rzdnu4u\"\n  },\n  \"purpose\": \"an object git keeps in a pack is read from it as git wrote it, its deltas applied, and a pack is refused for each fault its suite's table names.\",\n  \"intention\": \"reads git's pack format of version 2 or 3, as gitformat-pack describes it, located by its {@link GitPackIndex}; takes and hands out each address as a {@link Cid}, and each object as a {@link GitObject}, so it is read only where it matches the address asked for; inflates through {@link Zlib}, hashes with the habitat's `crypto.subtle`, and compares and names bytes through `../bytes.ts`.\\n\\n@see https://git-scm.com/docs/gitformat-pack\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"checksum\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"../objects/GitObject.descriptor.jsonld\",\n    \"GitPackIndex.descriptor.jsonld\",\n    \"../Zlib.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"bytes\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"index\",\n          \"type\": {\n            \"@id\": \"GitPackIndex.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"ends\",\n          \"type\": \"Map<number, number>\"\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"The pack the bytes of a `.pack` file hold, located by the bytes of its `.idx` file. Refused, naming the fault, where {@link GitPackIndex.read} refuses the index, where git refuses to open the pack — no pack of version 2 or 3, a count of objects other than the index's, a checksum other than the one the index was written for, an offset outside its objects — and where `git verify-pack` refuses it: a checksum the bytes do not hash to, two names at one offset.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"pack\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"index\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"GitPack.descriptor.jsonld\"\n            }\n          ]\n        }\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"addresses\",\n      \"readonly\": true,\n      \"documentation\": \"The objects the pack holds, as the addresses their ids are, in git's order.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"object\",\n      \"documentation\": \"The object at an address, its deltas applied, or `undefined` where the pack does not hold it. Refused, naming the fault, where git refuses to read it — a type git does not write, a size other than its stream gives, a stream that is no zlib stream or whose Adler-32 does not match, a delta's base outside the pack or before its start, a delta that does not fit its base or its own size, or shorter than git's 4 bytes — where `git verify-pack` refuses it — a stream followed by more bytes before the next object, a delta's base that is no object of the pack, deltas whose bases lead back to themselves — and where the object read does not match the address, as an index naming it at another object's offset makes it.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              {\n                \"@id\": \"../objects/GitObject.descriptor.jsonld\"\n              },\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    }\n  ]\n}\n",
			"common/file-system/git/packs/GitPackIndex.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitPackIndex.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreieyrj4iizeagf6bj4xgvzcjjhmusvx4wttpeqpbxaarld7rzdnu4u\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../bytes.ts\": \"bafkreihcrlyddadhfvl3oxhmxu5ybjpavqeiljcoagjirew3b32mixkxmu\"\n  },\n  \"purpose\": \"a pack index says where in its pack each object it names starts, and an index is refused for each fault its suite's table names.\",\n  \"intention\": \"reads git's pack index of version 2, as gitformat-pack describes it, for {@link GitPack}; hands each name out as the {@link Cid} its git object id is; hashes with the habitat's `crypto.subtle`, and compares and names bytes through `../bytes.ts`.\\n\\n@see https://git-scm.com/docs/gitformat-pack\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"checksum\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"checksum\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"names\",\n          \"type\": \"Uint8Array\"\n        },\n        {\n          \"name\": \"offsets\",\n          \"type\": {\n            \"elementType\": \"number\"\n          }\n        },\n        {\n          \"name\": \"fanout\",\n          \"type\": {\n            \"elementType\": \"number\"\n          }\n        },\n        {\n          \"name\": \"pack\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"visibility\": \"private\"\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"static\": true,\n      \"documentation\": \"The index the bytes of a `.idx` file hold. Refused, naming the fault, where git refuses to open it — no index of version 2, a fanout that falls, a size that fits no index of as many objects, more 64-bit offsets than all but one of its objects take — where `git verify-pack` refuses it — a checksum the bytes do not hash to, names out of git's order or twice, a fanout that does not count them, an offset naming no 64-bit entry the index holds — and, as limits of this reader, an index of version 1, one of a SHA-256 repository, and an offset beyond what a number holds exactly. Each entry's CRC-32 is not checked; every object {@link GitPack} hands out is checked against the address asked for.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"bytes\",\n          \"type\": \"Uint8Array\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": {\n          \"@list\": [\n            {\n              \"@id\": \"GitPackIndex.descriptor.jsonld\"\n            }\n          ]\n        }\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"addresses\",\n      \"readonly\": true,\n      \"documentation\": \"The objects the index names, as the addresses their ids are, in git's order.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"offset\",\n      \"documentation\": \"Where in the pack the object at an address starts, or `undefined` where the index does not name it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"number\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"offsets\",\n      \"readonly\": true,\n      \"documentation\": \"Every offset the index names, in the order of its names, a frozen copy of its own.\",\n      \"type\": {\n        \"elementType\": \"number\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"pack\",\n      \"readonly\": true,\n      \"documentation\": \"The checksum of the pack the index was written for, which ends that pack, a copy of its own.\",\n      \"type\": \"Uint8Array\"\n    }\n  ]\n}\n",
			"common/file-system/git/refs/GitRefs.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GitRefs.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigdtplve34hipkhjutissblgjcd76bfnzugusgxibclbfvq62n6jm\",\n  \"reads\": {\n    \"../../../0field/Cid.ts\": \"bafkreidgovy3gvdai2aw4u5dtj6fs2iqnr3xa77pu7i2jqetd6ox3qso4y\",\n    \"../../Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../GitConfig.ts\": \"bafkreif33oo4wgn25p5wid3mq3fu2ihqelzowixuwwmpotpjdrbtb2vz6u\"\n  },\n  \"purpose\": \"read the refs a working tree sees as git reads them, and refuse, naming the fault, what git or this reader cannot read.\",\n  \"intention\": \"reads git's files ref store, as gitrepository-layout describes it — loose refs, `packed-refs` and symbolic refs — over the {@link Folder}s of a working tree's git dir and its common dir, which {@link GitRepository} finds; reads the common dir's config through {@link GitConfig}; hands each object out as the {@link Cid} its git object id is.\\n\\n@see https://git-scm.com/docs/gitrepository-layout\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"path\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../0field/Cid.descriptor.jsonld\",\n    \"../../Entry.descriptor.jsonld\",\n    \"../GitConfig.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"gitDir\",\n          \"type\": \"Folder\"\n        },\n        {\n          \"name\": \"commonDir\",\n          \"type\": \"Folder\"\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The object a ref names — `HEAD` or a full name under `refs/` — following symbolic refs, at most four in a row, the first counted, as git follows them; `undefined` where no ref has the name or a symbolic ref names a branch not yet born. Refused, naming the fault, where the name is none git allows, where a loose ref holds neither an id nor a symbolic ref git reads — the packed ref of the same name left aside in both cases — where a chain runs longer or leads back to itself, and where `packed-refs`, read once no loose ref holds the name, holds a line git does not read. As rules of this reader where git's own commands answer apart: a loose ref is read beside a `packed-refs` git does not read; the null id is refused, and so is a `packed-refs` naming a ref twice or out of the order its header promises; a ref file in another encoding than UTF-8 is refused as a limit. A loose ref git keeps as a symbolic link reads as no ref, as a Folder holds no link.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"../../../0field/Cid.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"target\",\n      \"documentation\": \"The ref a symbolic ref names, as it holds it, even a branch not yet born; `undefined` where the name holds an id or no ref. Refused as {@link resolve} refuses a name or a loose ref.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"name\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"all\",\n      \"readonly\": true,\n      \"documentation\": \"Every ref this working tree sees under `refs/`, by its full name in git's order, as the object it names: a loose ref over a packed one, a symbolic ref as what it resolves to, left out where it names a branch not yet born, and a file named as git names no ref — starting with `.` or ending with `.lock` — passed over, as git lists them; a loose ref kept as a symbolic link left out, as a Folder holds no link. Refused, as a rule of this reader where git for-each-ref passes over it with a warning, where any ref it holds is refused or a loose ref's name is one git does not allow.\",\n      \"type\": \"Map<string, Cid>\"\n    }\n  ]\n}\n",
			"common/graphs/GraphNode.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"GraphNode.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreifrhk7vrs6nwiok3aqjvzgr7ptzett35b5u3ej3s4x6iyxewjql6u\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\"\n  },\n  \"purpose\": \"give every graph its operations once.\",\n  \"intention\": \"a graph's node, as graph theory has it, with no node chosen as root; asks its realization for only its neighbours, the nodes one edge away. A SmartObject, its model the realization's.\",\n  \"extends\": {\n    \"expression\": \"SmartObject.Class\",\n    \"typeArguments\": [\n      \"TModel\"\n    ]\n  },\n  \"uses\": [\n    \"../0field/descriptor/Descriptor.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"neighbours\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"T\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"is\",\n      \"documentation\": \"Whether `other` is this node; realizations that hand out fresh objects for one node compare their identity.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"other\",\n          \"type\": \"T\"\n        }\n      ],\n      \"returnType\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"reachable\",\n      \"documentation\": \"Every other node a path leads to, each once, nearest first; lazy, so a large graph is read only as far as asked.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"Generator<T>\"\n    }\n  ]\n}\n",
			"common/graphs/RootedTreeNode.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"RootedTreeNode.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigcv7rrvw5pnqt47c3dzvjhxkzoau5rtsbmxt4ymqftnbcowptfii\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"./GraphNode.ts\": \"bafkreifrhk7vrs6nwiok3aqjvzgr7ptzett35b5u3ej3s4x6iyxewjql6u\"\n  },\n  \"purpose\": \"give every rooted tree its operations once.\",\n  \"intention\": \"a tree's node, as graph theory has it — a {@link GraphNode} with one node chosen as root, so its neighbours are a parent and children; asks its realization for only those two.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"GraphNode.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"T\",\n      \"TModel\"\n    ]\n  },\n  \"realizes\": [\n    \"GraphNode.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../0field/descriptor/Descriptor.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"parent\",\n      \"readonly\": true,\n      \"type\": {\n        \"types\": [\n          \"T\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"children\",\n      \"readonly\": true,\n      \"documentation\": \"Its children, in no promised order; a realization that has one promises it itself.\",\n      \"type\": {\n        \"elementType\": \"T\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"neighbours\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"T\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"ancestors\",\n      \"readonly\": true,\n      \"documentation\": \"The parent, then each ancestor up to the root, nearest first.\",\n      \"type\": {\n        \"elementType\": \"T\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"root\",\n      \"readonly\": true,\n      \"type\": \"T\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"siblings\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"T\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"depth\",\n      \"readonly\": true,\n      \"type\": \"number\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"isLeaf\",\n      \"readonly\": true,\n      \"type\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"descendants\",\n      \"documentation\": \"Every node below, pre-order: a node before its children; lazy, so a large tree is read only as far as asked.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"Generator<T>\"\n    }\n  ]\n}\n",
			"common/loading/ModuleHookChain.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"ModuleHookChain.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n  \"reads\": {\n    \"../0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\"\n  },\n  \"purpose\": \"let loading in any habitat be extended by hooks.\",\n  \"intention\": \"uses {@link ModuleHook}s; each kernel — Node's, Bun's, the browser's — carries one chain and hands each import to it, and `OField` hands it to a program as `hooks`.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"hooks\",\n            \"type\": {\n              \"elementType\": \"string\"\n            }\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../0field/OFieldIri.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": []\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"use\",\n      \"documentation\": \"Puts a hook in use after those already in use, its name kept in the model.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"hook\",\n          \"type\": \"ModuleHook\"\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The first URL a hook resolves the specifier to, the hooks asked in the order they were put in use; `undefined` where none does.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolveImport\",\n      \"documentation\": \"The URL an import resolves to, as {@link ModuleHookChain.resolve} names it; refused, naming the specifier, where it is written in a scheme a hook in use names and no hook answers it, as no runtime resolves such a scheme itself. A kernel asks it for each import its runtime hands it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"locate\",\n      \"documentation\": \"Where an address lies, read from an anchor: a URL or a 0field IRI as the hooks resolve it, where one does; a Windows path from its drive letter, `C:\\\\x.ts` or `C:/x.ts`, as the file it names; any other path read from the anchor. Refused, naming the address, where it names a data ref ({@link OFieldIri.isDataRef}): a data ref holds data, and code runs from a branch, a tag or a release.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"anchor\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"moduleOf\",\n      \"documentation\": \"The URL of the module a type IRI names, `<type>.ts` as the hooks resolve it from a parent, otherwise `<type>.tsx`, a class written in TSX, where no hook answers for `<type>.ts`; refused before anything resolves where the type names a data ref — a ref under `refs/` that is no branch — as what is stored as data never runs, refused as a hook refuses either, and refused naming `<type>.ts` where no hook answers for either.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"type\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"load\",\n      \"documentation\": \"The first source a hook loads the URL as, the hooks asked in the order they were put in use; `undefined` where none does.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"ModuleSource\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"observe\",\n      \"documentation\": \"Hands a specifier's final resolution to every hook that observes. A kernel calls it however the specifier was reached, by a hook or by the environment's own, so a hook that only watches need not resolve anything itself to see it.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\"\n    }\n  ]\n}\n",
			"common/loading/Program.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Program.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\"\n  },\n  \"purpose\": \"be one program a realm runs, so whoever started it can await its start, find it from its SmartObject, and stop it.\",\n  \"intention\": \"the kernels make one for each program their realm was started with, and `OField` one more for each it runs beside them; `OField` hands it out and names it for its SmartObject.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"address\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"words\",\n            \"type\": {\n              \"elementType\": \"string\"\n            }\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"attach\",\n            \"optional\": true,\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"view\",\n            \"optional\": true,\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"address\",\n                \"type\": \"string\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"words\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"attach\",\n                \"optional\": true,\n                \"type\": \"string\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"view\",\n                \"optional\": true,\n                \"type\": \"string\"\n              }\n            ]\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"smartObject\",\n      \"readonly\": true,\n      \"documentation\": \"The SmartObject it runs, once it has begun; none before.\",\n      \"type\": {\n        \"types\": [\n          \"SmartObject\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"heard\",\n      \"readonly\": true,\n      \"documentation\": \"The words its SmartObject hears: every word given where its file names its model, otherwise those after the model's address; none before it has begun.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"finished\",\n      \"readonly\": true,\n      \"documentation\": \"Settles once the start of the SmartObject it runs has finished, failing as that start fails.\",\n      \"type\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"begin\",\n      \"documentation\": \"Runs a SmartObject as this program, hearing the words given: starts it, {@link Program.finished} settling with that start. Refused once it runs one.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"smartObject\",\n          \"type\": \"SmartObject\"\n        },\n        {\n          \"name\": \"heard\",\n          \"type\": {\n            \"elementType\": \"string\"\n          }\n        }\n      ],\n      \"returnType\": \"void\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"stop\",\n      \"documentation\": \"Stops the SmartObject it runs; nothing before it has begun.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"common/persistence/JsonLd.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"JsonLd.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiddk5efaccgesjlfld3wlajrxsxpvf6bxik2dyqxtfknk4kxmeva4\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../0field/json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\",\n    \"../0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"./relations/Relation.ts\": \"bafkreiap3gr7lfsmtlvd2su56dvd2e27gccytl7naejljpwj3tum4jpcnq\",\n    \"./relations/RelationList.ts\": \"bafkreict6hvr2fiaswg7z6ibiwv43k5rjxd7rsozbh3twgxyznju4i7y7u\",\n    \"./relations/RelationMap.ts\": \"bafkreibricqxfes3tvyd6o4m7dtxgblpkv6tbek3ydyj62wlt3lrbbebmu\",\n    \"./relations/RelationSet.ts\": \"bafkreigdhwunipqhnmqaveadyf7yabjlql3owieboukiqo325rxky6l76m\"\n  },\n  \"purpose\": \"hold a SmartObject's model and type as the JSON-LD a node is stored as.\",\n  \"intention\": \"what a `Persistence` reads and writes a stored text with, each the other's inverse, but for an empty RelationMap under no `@index` term, which reads back as an empty RelationSet; its links are the data of {@link Relation}, {@link RelationList}, {@link RelationSet} and {@link RelationMap}, its ids {@link OFieldIri}s where they name the 0field. A {@link Workbench} is the one node that carries its own `@context`, the dictionary of its words, which a node naming it reads its terms through.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"Record<string, never>\"\n    ]\n  },\n  \"uses\": [\n    \"../0field/workbench/Workbench.descriptor.jsonld\",\n    \"../0field/OFieldIri.descriptor.jsonld\",\n    \"../0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"relations/Relation.descriptor.jsonld\",\n    \"relations/RelationList.descriptor.jsonld\",\n    \"relations/RelationMap.descriptor.jsonld\",\n    \"relations/RelationSet.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"depth\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"The deepest a node nests its arrays and objects.\",\n      \"type\": \"128\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"documentation\": \"The type and model of the node a text holds, read from `location`; `context` hands out the text held at an address. Refused, naming the location, where the text holds no node.\\n\\nA node is one JSON object, nesting at most {@link JsonLd.depth} deep. It keeps its `@id`, or `location` where it names none, and every id it names is made absolute against `location` — JSON-LD's own base — one naming its scheme taken as it stands, but for a 0field IRI naming no ref of the same SmartObject as a tree read at a ref that pins it — a sha, a version, a range — which names that tree, its context and its type among them, where at a head — no ref, `latest`, a branch, a data ref — it stands; a `file:` id is refused in a node not read from a file, so what a tree holds cannot read this host's disk. Its links become the relations' data: `{\\\"@id\\\"}` a Relation's `{\\\"relation\\\"}`, a plain array of them a RelationSet's `{\\\"set\\\"}`, `@list` a RelationList's `{\\\"list\\\"}`, an array of `{\\\"@id\\\", \\\"@index\\\"}` a RelationMap's `{\\\"map\\\"}`, `{\\\"@set\\\"}` a set as well, so an empty one has a form; a blank node's `_:` stays data. `@context` and `@type` leave the model: the type is the IRI its `@type` names, a term of its context — inline or held at the address it names — as the context defines it, or else expanded through its `@vocab`; a type naming no ref of the workbench whose context the node names at a ref that pins it — a version, a range — takes that ref. A context holds `@vocab` and term definitions: an IRI, or an object of `@id`, `@type: \\\"@id\\\"` and `@container` `@set`, `@list` or `@index`. A value under a term of type `@id` is read as the links it names — a string a Relation's, an array of strings under `@set` a RelationSet's, under `@list` a RelationList's, an object of strings under `@index` a RelationMap's, an empty object an empty one — whatever shape it has otherwise reads as above. A node of type Workbench keeps its inline `@context` in its model, as `@context`: the workbench carries its own. A context at a root's `corpus.jsonld` or `context.jsonld`, the names of its `workbench.jsonld` before, is refused.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"text\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"context\",\n          \"type\": \"(address: string) => Promise<string>\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"type\",\n                \"type\": \"string\"\n              },\n              {\n                \"kind\": \"property\",\n                \"name\": \"model\",\n                \"type\": \"{ [key: string]: Serializable }\"\n              }\n            ]\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"write\",\n      \"documentation\": \"The text a model is stored as, of the type it names, at `location` where one is given; its ids as they stand, a `file:` one relative to a `file:` location. An empty RelationMap under no `@index` term is written as an empty set's `{\\\"@set\\\": []}`, so it reads back as an empty RelationSet.\\n\\nA model holding an `@context` is a workbench's: the node carries it as its own dictionary, its `@type` the term the dictionary defines for the type where it defines one. Each field whose term in it is of type `@id` and has the container its relation takes — none for a Relation, `@set`, `@list`, `@index` — is written as plain strings, an oField id of the node's own SmartObject and ref relative to `location`.\\n\\nA type that is a term at the root of a workbench — `0field://<namespace>/<Name>/<Term>` — or lies in a folder of it, each segment a term, names that workbench's `workbench.jsonld`, the dictionary of its words, and is written in them where that dictionary is given, a type in a folder by its term only where the dictionary defines it as that type, as {@link JsonLd.dictionary} loads it: each field as a workbench's own is. One pinned to a ref — a sha, a version, a range — names that workbench's `workbench.jsonld` at the same ref and is written as its IRI, so the ref stays with the node; one outside an oField vocabulary, or at a head ref — a branch, a data ref — is written as its IRI, with no context. Written to a `file:` location, every `file:` id — its own among them — is relative to it, so a tree of nodes committed and read from anywhere else names its own places there.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": \"{ [key: string]: Serializable }\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"location\",\n          \"type\": \"string\",\n          \"optional\": true\n        },\n        {\n          \"name\": \"dictionary\",\n          \"type\": \"unknown\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": \"string\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"dictionary\",\n      \"documentation\": \"The dictionary a model of a type is written in, its workbench's `workbench.jsonld` loaded as {@link JsonLd.read} loads the context a node names; none for a model holding its own, a workbench's, or a type written whole.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": \"{ [key: string]: Serializable }\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"context\",\n          \"type\": \"(address: string) => Promise<string>\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"unknown\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"relations\",\n      \"documentation\": \"Every id the relations of a model name, in the order they stand.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": \"Serializable\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      }\n    }\n  ]\n}\n",
			"common/persistence/LayeredStorage.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"LayeredStorage.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreifigxifuhj5sgarcof352wopdhx3wkr6hfrna7jdcucwh53e5kjca\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\"\n  },\n  \"purpose\": \"each address is read from the one storage it belongs to: the latest layer that claims it, every other address from the base storage.\",\n  \"intention\": \"realizes the {@link Storage} a {@link Persistence} reads through, over the storage its host hands out and the storage each {@link PersistenceReader} hands out.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"Record<string, never>\"\n    ]\n  },\n  \"uses\": [\n    \"Persistence.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"base\",\n          \"type\": \"Storage\"\n        },\n        {\n          \"name\": \"layers\",\n          \"type\": {\n            \"elementType\": \"Layer\"\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"location\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"afresh\",\n          \"type\": \"boolean\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"getSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"list\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"listSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"hasSync\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realizes\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realized\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"SmartObject\",\n      \"system\": true\n    }\n  ]\n}\n",
			"common/persistence/Persistence.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Persistence.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"./JsonLd.ts\": \"bafkreiddk5efaccgesjlfld3wlajrxsxpvf6bxik2dyqxtfknk4kxmeva4\",\n    \"./LayeredStorage.ts\": \"bafkreifigxifuhj5sgarcof352wopdhx3wkr6hfrna7jdcucwh53e5kjca\",\n    \"./relations/Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\",\n    \"./relations/Relation.ts\": \"bafkreiap3gr7lfsmtlvd2su56dvd2e27gccytl7naejljpwj3tum4jpcnq\"\n  },\n  \"purpose\": \"keep SmartObjects beyond the process that created them.\",\n  \"intention\": \"has the shape of the {@link Restoring} every relation asks for, and uses a {@link Host}: the {@link Storage} of the habitat it runs in, of the started file's place or of a place a program names; the class a type IRI names there; and the anchor it reads that place from, which it hands every {@link PersistenceReader} and {@link PersistenceWriter} registered, reading through a {@link LayeredStorage} over them. It reads and writes a stored text as {@link JsonLd}, and speaks to {@link Relation} and to each SmartObject's `Lifecycle`; a {@link Workbench} it puts as the `workbench.jsonld` of the root its `@id` names.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      \"Record<string, never>\"\n    ]\n  },\n  \"uses\": [\n    \"../0field/workbench/Workbench.descriptor.jsonld\",\n    \"../0field/OFieldIri.descriptor.jsonld\",\n    \"../0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"JsonLd.descriptor.jsonld\",\n    \"LayeredStorage.descriptor.jsonld\",\n    \"relations/Relation.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"host\",\n          \"type\": {\n            \"typeName\": \"Promise\",\n            \"typeArguments\": [\n              \"Host\"\n            ]\n          }\n        },\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"useWriter\",\n      \"static\": true,\n      \"documentation\": \"Registers a writer beside those registered before, which {@link Persistence.put} delegates the I/O of the locations its storage writes to — where several write one, the latest registered; called by a habitat or a persistence layer as it loads. Returns what takes this registration away again.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"writer\",\n          \"type\": \"PersistenceWriter\"\n        }\n      ],\n      \"returnType\": \"() => void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"useReader\",\n      \"static\": true,\n      \"documentation\": \"Registers a reader beside those registered before, through whose storage every persistence of the realm reads the addresses it reads — where several read one, the latest registered — and every other address through its host's storage; called by a persistence layer as it loads. Returns what takes this registration away again.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"reader\",\n          \"type\": \"PersistenceReader\"\n        }\n      ],\n      \"returnType\": \"() => void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"typeOf\",\n      \"static\": true,\n      \"documentation\": \"The type IRI a SmartObject was last restored from a stored text or put as, through any persistence of the realm; `undefined` for one made in memory or realized by its host.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"smartObject\",\n          \"type\": \"SmartObject\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The persistence of the realm that last restored a SmartObject from a stored text or put it, so a SmartObject that keeps no list of what leads to it asks that one; `undefined` for one made in memory or realized by its host.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"smartObject\",\n          \"type\": \"SmartObject\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          {\n            \"@id\": \"Persistence.descriptor.jsonld\"\n          },\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"at\",\n      \"documentation\": \"A persistence over the storage of another place — a folder, as a path — for a program that keeps what belongs to a repository other than its own; its SmartObjects are its own, apart from this one's.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"place\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"Persistence.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"restore\",\n      \"documentation\": \"The SmartObject an address names, created once per id, whether reached by where it is stored or by the `@id` it holds; refused, naming it, where nothing there restores — and, where a vocabulary is named, where its type is no term of it, before its class is loaded, so reading data runs no code the reader did not choose.\\n\\nEach one created is named to {@link Relation} as made here, so its relations restore through this persistence too, and its `restored()` is awaited before the restore that created it resolves — anyone reaching it meanwhile, a cycle or another restore, gets it as made — a failure failing that restore, naming its id. What the storage realizes rather than stores — a repository — is handed out the same way, one instance for every location naming it, and is of no vocabulary.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"vocabulary\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"SmartObject\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"reread\",\n      \"documentation\": \"Reads the text stored at an address again into the SmartObject held here for it, through its `update`, so whoever observes it hears the keys a human changed there, and none where a put of its own reads back; nothing where nothing here was restored from or put at that address. Refused, naming it, where the text there now holds another type than the SmartObject was restored as, or refuses as a restore refuses.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"typeAt\",\n      \"documentation\": \"The type IRI of the node stored at an address, read through its `@context` as {@link Persistence.restore} reads it, without loading its class; none for what the storage realizes; refused, as a restore is, where nothing there is stored.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"relationsAt\",\n      \"documentation\": \"The address of the `@context` the node stored at an address names, where it names one by address, and the id of every relation of its model, in the order they stand — each as {@link Persistence.restore} reads it: absolute against the address and, where it names no ref of the tree read at a ref that pins it, at that ref — without loading its class; none for what the storage realizes; refused, as a restore is, where nothing there is stored or it holds no node.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"types\": [\n              {\n                \"members\": [\n                  {\n                    \"kind\": \"property\",\n                    \"name\": \"context\",\n                    \"type\": {\n                      \"types\": [\n                        \"string\",\n                        \"undefined\"\n                      ]\n                    }\n                  },\n                  {\n                    \"kind\": \"property\",\n                    \"name\": \"relations\",\n                    \"type\": {\n                      \"elementType\": \"string\"\n                    }\n                  }\n                ]\n              },\n              \"undefined\"\n            ]\n          }\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"documentation\": \"Whether anything is stored at an address — nothing where the place it names is not on this host; refused where it names no place.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"put\",\n      \"documentation\": \"Stores SmartObjects at their `@id`s in one put, with every SmartObject held here that a relation of theirs names and the storage lacks — so SmartObjects new together, a cycle among them, are stored together. A SmartObject given with its type is put as that type; one alone, as it was restored or put before, and a new one as the `static type` its own class declares, one it inherits left out. It replaces only what this persistence read or wrote there. Refused, nothing written, where one names no `@id` of its own location or no type, would not restore as it is put, would take a place this persistence did not read or write, relates to a place written here that holds nothing and nothing held, or is — or claims the `@id` of — what the storage realizes, where no writer registered writes one of their locations, naming it, or where their locations go through more than one writer, naming each with its writer. It resolves once the writer has stored them, and rejects as the writer rejects.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"given\",\n          \"type\": {\n            \"elementType\": {\n              \"types\": [\n                \"SmartObject\",\n                \"[SmartObject, string]\"\n              ]\n            }\n          },\n          \"rest\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"written\",\n      \"documentation\": \"The text a SmartObject is stored as, the one a {@link Persistence.put} hands its writer, for a program that hands the model to another realm itself: given with its type, written as that type; alone, as the type this persistence restored or put it as, else the `static type` its own class declares. Its ids stand as they are, at no location; nothing is stored. Refused as a put refuses, where it names no `@id` or no type, or would not restore as it is written.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"given\",\n          \"type\": {\n            \"types\": [\n              \"SmartObject\",\n              \"[SmartObject, string]\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"all\",\n      \"documentation\": \"Every SmartObject stored below an address, created as it is reached, each once; refused as {@link Persistence.restore} refuses.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"vocabulary\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": \"AsyncGenerator<SmartObject>\"\n    }\n  ]\n}\n",
			"common/persistence/relations/Arcs.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Arcs.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\"\n  },\n  \"purpose\": \"lead from one SmartObject to SmartObjects of one class, by the ids its model names.\",\n  \"intention\": \"the abstract SmartObject a relation extends with the shape of its model; uses a {@link Restoring}, and names no format and no storage.\",\n  \"extends\": {\n    \"expression\": \"SmartObject.Class\",\n    \"typeArguments\": [\n      \"TModel\"\n    ]\n  },\n  \"uses\": [\n    \"../../0field/descriptor/Descriptor.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": \"TModel\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": {\n            \"types\": [\n              \"Class<T>\",\n              \"SmartObject\"\n            ]\n          },\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"use\",\n      \"static\": true,\n      \"documentation\": \"Makes `restoring` the one every relation of this process creates its SmartObjects by.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"restoring\",\n          \"type\": \"Restoring\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"made\",\n      \"static\": true,\n      \"documentation\": \"Records that `restoring` made a SmartObject, so the relations it comes from restore through that one.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"made\",\n          \"type\": \"SmartObject\"\n        },\n        {\n          \"name\": \"restoring\",\n          \"type\": \"Restoring\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"restore\",\n      \"static\": true,\n      \"documentation\": \"The SmartObject of `type` an id names, created by `from` where it is a {@link Restoring} — a persistence kept for another repository — else by the one that made `from`, else by this process's — only of a vocabulary's types, where one is named; refused before one is in use, or where it is of another class.\",\n      \"typeParameters\": \"T extends SmartObject\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"Class<T>\"\n        },\n        {\n          \"name\": \"vocabulary\",\n          \"type\": \"string\",\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": {\n            \"types\": [\n              \"SmartObject\",\n              \"Restoring\"\n            ]\n          },\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"T\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"static\": true,\n      \"documentation\": \"Whether anything is stored at an id, as `from` tells it where it is a {@link Restoring}, else the one that made it, else this process's.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"from\",\n          \"type\": {\n            \"types\": [\n              \"SmartObject\",\n              \"Restoring\"\n            ]\n          },\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"isId\",\n      \"static\": true,\n      \"documentation\": \"Whether a value can be the id of a SmartObject: a string, not empty.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"value\",\n          \"type\": \"unknown\"\n        }\n      ],\n      \"returnType\": \"value is string\",\n      \"system\": true\n    }\n  ]\n}\n",
			"common/persistence/relations/Relation.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"Relation.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiap3gr7lfsmtlvd2su56dvd2e27gccytl7naejljpwj3tum4jpcnq\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\"\n  },\n  \"purpose\": \"reach the one SmartObject a model names.\",\n  \"intention\": \"the {@link Arcs} of one id, its model a relation's data.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"Arcs.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"T\",\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"relation\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"Arcs.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"relation\",\n                \"type\": \"string\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"Class<T>\"\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"relation\",\n                \"type\": \"string\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"relation\",\n                \"type\": \"string\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": {\n            \"types\": [\n              \"Class<T>\",\n              \"SmartObject\"\n            ]\n          },\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"The SmartObject it names, created only when asked for.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"T\"\n        ]\n      }\n    }\n  ]\n}\n",
			"common/persistence/relations/RelationList.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"RelationList.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreict6hvr2fiaswg7z6ibiwv43k5rjxd7rsozbh3twgxyznju4i7y7u\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\"\n  },\n  \"purpose\": \"reach the SmartObjects a model names, in their order.\",\n  \"intention\": \"the {@link Arcs} of ids in order, its model a list.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"Arcs.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"T\",\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"list\",\n            \"type\": {\n              \"elementType\": \"string\"\n            }\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"Arcs.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"list\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"Class<T>\"\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"list\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"list\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": {\n            \"types\": [\n              \"Class<T>\",\n              \"SmartObject\"\n            ]\n          },\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"length\",\n      \"readonly\": true,\n      \"documentation\": \"How many it names.\",\n      \"type\": \"number\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"at\",\n      \"documentation\": \"The SmartObject at a place, counted from 0; refused where it names none.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"index\",\n          \"type\": \"number\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"T\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"[Symbol.asyncIterator]\",\n      \"documentation\": \"Each SmartObject in order, created as it is reached, a repeated id the same SmartObject.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [],\n      \"returnType\": \"AsyncGenerator<T>\"\n    }\n  ]\n}\n",
			"common/persistence/relations/RelationMap.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"RelationMap.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibricqxfes3tvyd6o4m7dtxgblpkv6tbek3ydyj62wlt3lrbbebmu\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\"\n  },\n  \"purpose\": \"reach the SmartObjects a model names, each by its key.\",\n  \"intention\": \"the {@link Arcs} of ids by key, its model a map.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"Arcs.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"T\",\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"map\",\n            \"type\": \"{ [key: string]: string }\"\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"Arcs.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"map\",\n                \"type\": \"{ [key: string]: string }\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"Class<T>\"\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"map\",\n                \"type\": \"{ [key: string]: string }\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"map\",\n                \"type\": \"{ [key: string]: string }\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": {\n            \"types\": [\n              \"Class<T>\",\n              \"SmartObject\"\n            ]\n          },\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"keys\",\n      \"readonly\": true,\n      \"documentation\": \"The keys it names a SmartObject by.\",\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"The SmartObject of a key; refused where the key names none.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"key\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"T\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"[Symbol.asyncIterator]\",\n      \"documentation\": \"Each SmartObject with its key, created as it is reached.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [],\n      \"returnType\": \"AsyncGenerator<[string, T]>\"\n    }\n  ]\n}\n",
			"common/persistence/relations/RelationSet.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"RelationSet.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreigdhwunipqhnmqaveadyf7yabjlql3owieboukiqo325rxky6l76m\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"./Arcs.ts\": \"bafkreiekaorlyhhtpsyc4rsr5szoc4d6cw7h4fzwhwueapgyspkmtisvwu\"\n  },\n  \"purpose\": \"reach the SmartObjects a model names, each once.\",\n  \"intention\": \"the {@link Arcs} of ids each named once, its model a set.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"Arcs.descriptor.jsonld\"\n    },\n    \"typeArguments\": [\n      \"T\",\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"set\",\n            \"type\": {\n              \"elementType\": \"string\"\n            }\n          }\n        ]\n      }\n    ]\n  },\n  \"realizes\": [\n    \"Arcs.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"set\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": \"Class<T>\"\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"set\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    },\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"set\",\n                \"type\": {\n                  \"elementType\": \"string\"\n                }\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"type\",\n          \"type\": {\n            \"types\": [\n              \"Class<T>\",\n              \"SmartObject\"\n            ]\n          },\n          \"optional\": true\n        },\n        {\n          \"name\": \"from\",\n          \"type\": \"SmartObject\",\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"size\",\n      \"readonly\": true,\n      \"documentation\": \"How many it names.\",\n      \"type\": \"number\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"documentation\": \"Whether it names the SmartObject of an id.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"id\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"[Symbol.asyncIterator]\",\n      \"documentation\": \"Each SmartObject, created as it is reached.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [],\n      \"returnType\": \"AsyncGenerator<T>\"\n    }\n  ]\n}\n",
			"habitats/browser/BrowserKernel.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BrowserKernel.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiajrobrrdwhwl6gsbrhaqf62f3xtxyinbt2yigbolxnp5rf4e6ixa\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../common/0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../common/0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../../common/lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../../common/loading/Manu.ts\": \"bafkreiay4bo6b35oyjwvafvf37oezhpz34m4mzxmpu5kvdrmqbgtvi4gla\",\n    \"../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../../common/loading/Program.ts\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n    \"../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"./BrowserOFieldHook.ts\": \"bafkreiflrhvltihm7iouylwyrh6y3dftez75s27dqipjkpaxbvklqcp7ay\",\n    \"./BrowserStorage.ts\": \"bafkreiaj4g6tbf2sss4rmbscgpwdinlib7y4bqtdjg6hrmtnkjrix25ymm\"\n  },\n  \"purpose\": \"make loading work in a tab.\",\n  \"intention\": \"realizes {@link Manu} over the page the 0field was loaded into: the script tags of its own file name the programs a tab is started with, where each is shown and in which view, its {@link ModuleHookChain} carries the {@link BrowserOFieldHook}, and its storage, which a Persistence reads, is a {@link BrowserStorage}. It hands out a {@link Program} for each tag naming one. Its model names the 0field it loads for.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"oField\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"../../common/loading/Program.descriptor.jsonld\",\n    \"../../common/0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"../../common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"BrowserOFieldHook.descriptor.jsonld\",\n    \"BrowserStorage.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"hooks\",\n      \"readonly\": true,\n      \"type\": {\n        \"@id\": \"../../common/loading/ModuleHookChain.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"start\",\n      \"documentation\": \"Adds the {@link BrowserOFieldHook} to its chain, over the base the tags of its file name in `data-ofield`, or else the root of the host its file came from; refused, naming them, where its tags name more than one.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"started\",\n      \"readonly\": true,\n      \"documentation\": \"A program for each script tag of its file naming one in `data-start`, in the page's order: its address an oField IRI as the hooks resolve it, or a URL read from the page; its words the JSON array of strings in `data-words`, none where it names none, refused, naming it, where it holds anything else; shown where `data-attach` names, in the view whose file `data-view` names, read as its address is; refused, naming it, where either names a file on a data ref.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../common/loading/Program.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"anchor\",\n      \"documentation\": \"The URL a place reads from: the page, or a file in the folder a path names from the page, which need not exist.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"storage\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"BrowserStorage.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"classOf\",\n      \"documentation\": \"The class a type names, exported by default from its module. A SmartObject class named by a 0field IRI is recorded through its own `loaded`, the first time this kernel loads it and before any program has built it, as loaded from that IRI's namespace and the version its workbench's `workbench.jsonld` names, so its element is named after that release; a `workbench.jsonld` that holds no JSON object, or a version no element name holds, is refused, naming it.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"type\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"unknown\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"fill\",\n      \"documentation\": \"Fills nothing: a tab keeps no store, and reads what its server serves.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"_address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"attach\",\n      \"documentation\": \"Shows a SmartObject, an element in a tab: as the last child of what a selector or `body` names, or filling the viewport — html and body at the viewport's size without a margin, the SmartObject at theirs, laid out as its own sheet lays it out, as a block where that leaves it inline — through a stylesheet it adopts, leaving the page's own; refused, naming the place, where nothing in the page matches it.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"smartObject\",\n          \"type\": \"SmartObject\"\n        },\n        {\n          \"name\": \"where\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/browser/BrowserOFieldHook.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BrowserOFieldHook.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiflrhvltihm7iouylwyrh6y3dftez75s27dqipjkpaxbvklqcp7ay\",\n  \"reads\": {\n    \"../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\"\n  },\n  \"purpose\": \"load a SmartObject by its 0field IRI in a tab.\",\n  \"intention\": \"realizes {@link ModuleHook} for the `0field` scheme, which no browser imports, by naming the URL a web server serves the file at: the IRI's own path below the base its model names, and reads such a URL naming a ref back as its IRI for the tab's `BrowserStorage`. A browser extension, or anything else that reaches a tab's {@link ModuleHookChain}, answers in its place by coming first.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"base\",\n            \"documentation\": \"The URL the paths of 0field IRIs are read below, ending in `/`.\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../common/0field/OFieldIri.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"\\\"0field\\\"\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"schemes\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The URL of the file a 0field IRI names, exact in case: `0field://<namespace>/<Name>[@<ref>]:<subpath>` at `<base><namespace>/<Name>[@<ref>]/<subpath>`, the ref one segment however many slashes it holds, and `<Name>.ts` where it names no subpath. `0field://npm/…` it passes on.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"iriOf\",\n      \"documentation\": \"The 0field IRI a URL below its base names a file of a tree at a ref by, as {@link BrowserOFieldHook.resolve} names it read back: `<base><namespace>/<Name>@<ref>/<subpath>` as `0field://<namespace>/<Name>@<ref>:<subpath>`, so what is read there keeps its ref; none for a URL elsewhere, one naming no ref or no file, one with a query, which the IRI would drop, or one no 0field IRI holds.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"habitats/browser/BrowserStorage.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BrowserStorage.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiaj4g6tbf2sss4rmbscgpwdinlib7y4bqtdjg6hrmtnkjrix25ymm\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"./BrowserOFieldHook.ts\": \"bafkreiflrhvltihm7iouylwyrh6y3dftez75s27dqipjkpaxbvklqcp7ay\"\n  },\n  \"purpose\": \"find what a SmartObject is stored as, from a tab.\",\n  \"intention\": \"realizes the {@link Storage} a Persistence uses over the browser's `fetch`, which reads only by waiting: a 0field IRI at the URL the tab's {@link ModuleHookChain} names for it, a URL naming a file at a ref as the 0field IRI its {@link BrowserOFieldHook} reads it back as, so what is read there keeps its ref, any other address as a URL read from the place it anchors to, and a folder as its server lists it. What a read fetched, the tab's kernel keeps for the reads that answer at once.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"anchor\",\n            \"documentation\": \"The URL an address that names no scheme is read from.\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"BrowserOFieldHook.descriptor.jsonld\",\n    \"../../common/0field/OFieldIri.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"anchor\",\n                \"type\": \"string\"\n              }\n            ]\n          }\n        },\n        {\n          \"name\": \"hooks\",\n          \"type\": {\n            \"@id\": \"../../common/loading/ModuleHookChain.descriptor.jsonld\"\n          }\n        },\n        {\n          \"name\": \"fetched\",\n          \"type\": \"Map<string, string>\"\n        },\n        {\n          \"name\": \"named\",\n          \"type\": {\n            \"@id\": \"BrowserOFieldHook.descriptor.jsonld\"\n          },\n          \"optional\": true\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"location\",\n      \"documentation\": \"The location an address names: a 0field IRI in canonical form, any other address as the URL it names from the anchor, or the 0field IRI that URL names a file at a ref by, where its hook reads one back; a fragment dropped.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"The text at a location, fetched once and kept, or fetched again where `afresh` asks, past the browser's HTTP cache, kept in its place; refused, naming it, where the server holds none, and as {@link BrowserStorage.has} is.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"afresh\",\n          \"type\": \"boolean\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"getSync\",\n      \"documentation\": \"The text a read has fetched from a location; refused, naming it, where none has, as a tab reads only by waiting.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"documentation\": \"Whether the server holds a text at a location: none where it answers 404 or 410; refused, naming the URL and the status, where it answers any other failure.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"hasSync\",\n      \"documentation\": \"Whether a read has fetched a text at a location; refused, naming it, where none has.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"list\",\n      \"documentation\": \"The locations below a folder, as its server names them when asked for the folder's URL ending in `/` as `application/json`: a JSON list of addresses. None where it answers 404 or 410; refused, naming the URL, where it answers any other failure or no list of addresses.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"listSync\",\n      \"documentation\": \"Refused, naming the address: a tab lists only by waiting.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realizes\",\n      \"documentation\": \"None: a tab realizes no repository.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realized\",\n      \"documentation\": \"Refused: a tab realizes no repository.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"SmartObject\",\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/bun/BunKernel.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"BunKernel.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreihb23txdrez2thd5mf3mobfhhlq4bmhbklmw3jskomem67r5nhdwy\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../common/0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../common/lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../../common/loading/Manu.ts\": \"bafkreiay4bo6b35oyjwvafvf37oezhpz34m4mzxmpu5kvdrmqbgtvi4gla\",\n    \"../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../../common/loading/Program.ts\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n    \"../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"../node/file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n    \"../node/loading/NodeKernel.ts\": \"bafkreidjxpe7kcm6cgstktxetrpojvincrofx6kpyt6tjbmlufdxiyafhi\",\n    \"../node/loading/NodeNpmHook.ts\": \"bafkreiau3ac4nx4qdztobtxjqfnj3qke6kzdwnwuacqibk7ulzpblaa4qa\"\n  },\n  \"purpose\": \"make loading work in Bun.\",\n  \"intention\": \"realizes {@link Manu} as the {@link NodeKernel}, its storage, words and hooks Node's, its npm conditions Bun's — but carries its {@link ModuleHookChain} in Bun's runtime plugins, since Bun has no `module.registerHooks`.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../node/loading/NodeKernel.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"../node/loading/NodeKernel.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"../../common/loading/Program.descriptor.jsonld\",\n    \"../../common/0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"../node/loading/NodeNpmHook.descriptor.jsonld\",\n    \"../node/file-system/ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"constructors\": [\n    {\n      \"parameters\": [\n        {\n          \"name\": \"model\",\n          \"type\": {\n            \"members\": [\n              {\n                \"kind\": \"property\",\n                \"name\": \"oField\",\n                \"type\": \"string\"\n              }\n            ]\n          }\n        }\n      ]\n    }\n  ],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"hooks\",\n      \"readonly\": true,\n      \"type\": {\n        \"@id\": \"../../common/loading/ModuleHookChain.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"start\",\n      \"documentation\": \"Carries the chain in Bun's runtime plugins, once per process, after adding the hooks the NodeKernel adds. Bun reads `0field:…` as the namespace `0field`, and runs a plugin only for namespaces it was told of — so each scheme a hook names gets a plugin of its own, also when the hook arrives after the start. A hook's `file:` URL is loaded by Bun itself; any other URL lives in this kernel's namespace, where only the hooks load it. Bun's `onLoad` cannot pass a request on, so a hook that only observes is asked through {@link ModuleHookChain.observe}. A stored npm package's bare imports reach no runtime plugin, so its files are loaded rewritten, each specifier the hooks resolve replaced by what they resolve it to. Bun keeps a file's imports as resolved in its transpiler cache, across processes, so a carried release resolves to a name that is the same in each of them, and loading that name re-exports the release the process runs. Bun keys that cache by a file's text, so each source file is loaded with where the hooks resolve its imports written below it: a process whose stores or repository resolve them elsewhere reads the file afresh. Then it describes what builds carry ({@link NodeKernel.describeBuilds}), refused as that refuses.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/deno/DenoKernel.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"DenoKernel.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreidhxthopn7wq4eak2wgeef4hjuqydnybnfdln7s334eov7m2ac67u\",\n  \"reads\": {\n    \"../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../common/0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../common/lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../../common/loading/Manu.ts\": \"bafkreiay4bo6b35oyjwvafvf37oezhpz34m4mzxmpu5kvdrmqbgtvi4gla\",\n    \"../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../../common/loading/Program.ts\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n    \"../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"../node/loading/NodeKernel.ts\": \"bafkreidjxpe7kcm6cgstktxetrpojvincrofx6kpyt6tjbmlufdxiyafhi\"\n  },\n  \"purpose\": \"load SmartObjects in the Deno habitat.\",\n  \"intention\": \"realizes {@link Manu} by extending {@link NodeKernel}, since Deno supports Node's module API from 2.8. It differs in the `deno` export condition, in `Deno.mainModule` as the starting file, because a compiled binary does not name it in `process.argv`, and in loading a file by the path it is named by, links kept.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../node/loading/NodeKernel.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"../node/loading/NodeKernel.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"../../common/loading/Program.descriptor.jsonld\",\n    \"../../common/0field/descriptor/Descriptor.descriptor.jsonld\"\n  ],\n  \"constructors\": []\n}\n",
			"habitats/node/file-system/ReadOnlyGitFolder.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"ReadOnlyGitFolder.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreihnhtcqrm56drjq24kp4vcwzmjrtfbimflnbbri4npk7uftbw32qe\",\n  \"reads\": {\n    \"../../../common/file-system/git/GitRepository.ts\": \"bafkreiab3veqvayctsn4dj6jxt76sfk5orkraab6h3gkobsbeykwxrzyna\",\n    \"./ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\"\n  },\n  \"purpose\": \"run git on one repository, whatever repository the environment names.\",\n  \"intention\": \"a {@link ReadOnlyNodeFolder} that runs git; names where git works as the {@link GitRepository} there reads it.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../../common/file-system/git/GitRepository.descriptor.jsonld\"\n  ],\n  \"constructors\": []\n}\n",
			"habitats/node/file-system/ReadOnlyNodeFile.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"ReadOnlyNodeFile.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreid2qfmd7bzcehfbhwaxfzoo4p3io4lhabnk54zzd3mopjcahilada\",\n  \"reads\": {\n    \"../../../common/0field/json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"./ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\"\n  },\n  \"purpose\": \"read a file on disk.\",\n  \"intention\": \"realizes {@link File} over `node:fs`, which Node, Deno and Bun all implement, so one realization serves all three.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../../../common/file-system/Entry.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"children\",\n      \"readonly\": true,\n      \"type\": \"[]\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"readText\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"readJson\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"unknown\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"readJsonObject\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"{ [key: string]: unknown }\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"exists\",\n      \"readonly\": true,\n      \"type\": \"boolean\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"read\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [],\n      \"returnType\": \"Uint8Array\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"head\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"length\",\n          \"type\": \"number\"\n        }\n      ],\n      \"returnType\": \"Uint8Array\",\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/file-system/ReadOnlyNodeFolder.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n  \"reads\": {\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"./ReadOnlyNodeFile.ts\": \"bafkreid2qfmd7bzcehfbhwaxfzoo4p3io4lhabnk54zzd3mopjcahilada\"\n  },\n  \"purpose\": \"read a folder on disk.\",\n  \"intention\": \"realizes {@link Folder} over `node:fs`, which Node, Deno and Bun all implement, so one realization serves all three; it speaks the host's path notation and the `file:` URL a runtime loads by.\",\n  \"extends\": {\n    \"expression\": {\n      \"@id\": \"../../../common/file-system/Entry.descriptor.jsonld\"\n    }\n  },\n  \"realizes\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\"\n  ],\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"ReadOnlyNodeFile.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"native\",\n      \"static\": true,\n      \"documentation\": \"The folder at a path in the host's own notation — relative to the working folder, or absolute — holding the POSIX path every {@link Entry} holds.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"fromUrl\",\n      \"static\": true,\n      \"documentation\": \"The entry a `file:` URL names, as a folder of this realization — its `parent` is the folder holding it.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"urlOf\",\n      \"static\": true,\n      \"documentation\": \"The `file:` URL an entry's path is loaded by.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"entry\",\n          \"type\": {\n            \"@id\": \"../../../common/file-system/Entry.descriptor.jsonld\"\n          }\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"exists\",\n      \"readonly\": true,\n      \"type\": \"boolean\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"entries\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../common/file-system/Entry.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"children\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../common/file-system/Entry.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"real\",\n      \"readonly\": true,\n      \"documentation\": \"This folder by its real path, every link on the way followed, so one folder under two paths is one; refused where there is none.\",\n      \"type\": {\n        \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"file\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"ReadOnlyNodeFile.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"folder\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"path\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"ReadOnlyNodeFolder.descriptor.jsonld\"\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/file-system/ReadOnlyNodeStorage.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"ReadOnlyNodeStorage.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreickapailhjsmihdtapbxzo62xgk4obr5tgrgs5sywzwj44yry3uje\",\n  \"reads\": {\n    \"../../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../../common/0field/seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n    \"../../../common/0field/workbench/BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\",\n    \"../../../common/0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../../../common/file-system/git/GitNotes.ts\": \"bafkreigzytjf7mqs732kfzr5ph532bs2uojrvmexutgv6f3lo2jymuqzmq\",\n    \"../../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"../loading/NodeOFieldHook.ts\": \"bafkreig2dqwk76z5n4mj5grmwplfirmeqaej6mi3ahkdcqg6nb73qwvdfe\",\n    \"../loading/NodeStores.ts\": \"bafkreihtuu654xr3jg36jmbdeyrwbnyloc4s2vm5q23pyeaovarszqp4ou\",\n    \"./ReadOnlyNodeFile.ts\": \"bafkreid2qfmd7bzcehfbhwaxfzoo4p3io4lhabnk54zzd3mopjcahilada\",\n    \"./ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\"\n  },\n  \"purpose\": \"find what a SmartObject is stored as on this host's disk, and there the repositories that are SmartObjects themselves.\",\n  \"intention\": \"realizes the {@link Storage} a Persistence uses, over Node's API, which Node, Deno and Bun all implement. It finds a tree through the {@link NodeOFieldHook}, an npm package's version through {@link NodeStores} and {@link Releases}, realizes a repository's root as its {@link Workbench}, and finds a note of a notes ref through {@link GitNotes}. What a build carries of a workbench it registered, a {@link BuiltWorkbench}, is read from there, before any tree.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"main\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"../../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Releases.descriptor.jsonld\",\n    \"../../../common/file-system/git/GitNotes.descriptor.jsonld\",\n    \"../../../common/0field/workbench/BuiltWorkbench.descriptor.jsonld\",\n    \"../../../common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"../loading/NodeOFieldHook.descriptor.jsonld\",\n    \"../loading/NodeStores.descriptor.jsonld\",\n    \"ReadOnlyNodeFile.descriptor.jsonld\",\n    \"ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"location\",\n      \"documentation\": \"The location an address names: a 0field IRI as it stands, refused unless in canonical form, a path or a `file:` URL as its `file:` URL, a fragment dropped; no other scheme is read.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"has\",\n      \"documentation\": \"Whether a text is stored at a location; none is where this host holds no tree the location names. A location in a workbench a build registered is answered by what that build carries alone.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"boolean\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"hasSync\",\n      \"documentation\": \"{@link ReadOnlyNodeStorage.has}, answered at once.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realizes\",\n      \"documentation\": \"Whether a location names a repository by its root — a `file:` URL, or a 0field IRI naming no subpath whose tree is a git checkout; a tree in the stores holds no `.git`, whatever it commits, and is none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"realized\",\n      \"documentation\": \"The Workbench a location names by its root, named by its root's real `file:` URL, so every address of one names one, however a link on the way spells it; refused for a folder below a root, naming the root.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"../../../common/0field/workbench/Workbench.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"get\",\n      \"documentation\": \"The text at a location, read as UTF-8. A 0field IRI names a file in the tree the {@link NodeOFieldHook} finds for it from the started file's place: a tag or a sha in the stores, a branch in its repository. An npm package's, `0field://npm/<name>@<ref>`, names instead the node describing a version, `npm/<name>/<version>.descriptor.jsonld`, beside the version folder its ref names among those the stores describe: exact, the highest within a range, the latest for none, as {@link Releases} reads a ref. A file of the package names none. A location in a workbench a build registered is the text that build carries there, refused where it carries none.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"string\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"getSync\",\n      \"documentation\": \"{@link ReadOnlyNodeStorage.get}, answered at once.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"location\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"list\",\n      \"documentation\": \"The location of every text below an address, sorted: every name beginning with `.` skipped — a worktree's `.git` among them — and, in a tree, every name a 0field IRI cannot hold as it stands, one with `#`, `%` or `?`. Below an address in a workbench a build registered, what that build carries there. None below a folder on disk, in a tree this host holds, or in a build, where nothing is stored; refused, naming the address, where a file stands there.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          {\n            \"elementType\": \"string\"\n          }\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"listSync\",\n      \"documentation\": \"{@link ReadOnlyNodeStorage.list}, answered at once.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"elementType\": \"string\"\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeInstaller.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeInstaller.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibgpzp3hsbbqoo55jisfivbdhrye2evpxt7ou4hrgn5dnofougwii\",\n  \"reads\": {\n    \"../../../common/0field/seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\"\n  },\n  \"purpose\": \"put what a start lacks into this host's seedbank, the seed holding no installer of its own.\",\n  \"intention\": \"fetches the installer its model names — Core's, as {@link NodeInstaller.core} — at its latest release, as {@link Releases} picks it, with git and the credentials git holds, and runs it under `node` from the PATH — under Deno, Deno itself; {@link NodeKernel} asks it to install and to follow descriptors. Node's API, which Deno and Bun implement too.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"InstallerModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"repository\",\n            \"documentation\": \"The git repository it is cloned from, its releases its tags.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"installation\",\n            \"documentation\": \"The type of the model it is run with.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"program\",\n            \"documentation\": \"Its file, relative to the repository's root, run with that model.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"lowSpeedTime\",\n            \"documentation\": \"Seconds git may move less than a kilobyte a second over HTTP(S) while it lists or clones the installer, as git's `http.lowSpeedTime`.\",\n            \"type\": \"number\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"timeout\",\n            \"documentation\": \"Seconds each run of the installer may take.\",\n            \"type\": \"number\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/0field/seedbank/Releases.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"core\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"Core's installer, the one the seed fills the stores through.\",\n      \"type\": \"NodeInstaller\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"install\",\n      \"documentation\": \"Installs what the 0field IRIs name into this host's stores, then follows the descriptors `followed` answers once they are installed, installing what those use: the installer's latest release, cloned shallow into a temporary folder removed afterwards, run under `node` from the PATH — Deno's own runtime under Deno — once with the IRIs and once more with the descriptors `followed` answers, where it answers any, speaking on standard error; refused, naming why, where git lists or clones nothing, the repository names no release, `node` does not start, or the installer fails; and refused, naming what it waited for, where git moves less than a kilobyte a second over HTTP(S) for `lowSpeedTime` seconds while it lists or clones, or a run of the installer takes longer than `timeout` seconds, the installer then killed.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"iris\",\n          \"type\": {\n            \"elementType\": \"string\"\n          }\n        },\n        {\n          \"name\": \"followed\",\n          \"type\": \"() => string[]\"\n        }\n      ],\n      \"returnType\": \"void\"\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeKernel.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeKernel.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreidjxpe7kcm6cgstktxetrpojvincrofx6kpyt6tjbmlufdxiyafhi\",\n  \"reads\": {\n    \"../../../SmartObject.ts\": \"bafkreig7g2z7b4i6y33f2zadcvwuslvb5y2hpwurndrgwyrfvvj5zkuiq4\",\n    \"../../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../../common/0field/descriptor/Descriptor.ts\": \"bafkreic3glbifky5ihn6vwyw3wzoq6hg4ldgezclgfui5btauiyh3xi7pq\",\n    \"../../../common/0field/json/parsing.ts\": \"bafkreieqyjscliabbupj5yxqyaigc4amuealul5lgz7vvxr2uzfntl6vay\",\n    \"../../../common/0field/workbench/BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\",\n    \"../../../common/0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../../../common/lifecycle.ts\": \"bafkreigydsk67k6qf2abe5cg75hqc6lqfbkmsgglravp6r5abw3g2oznym\",\n    \"../../../common/loading/Manu.ts\": \"bafkreiay4bo6b35oyjwvafvf37oezhpz34m4mzxmpu5kvdrmqbgtvi4gla\",\n    \"../../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../../../common/loading/Program.ts\": \"bafkreia4rvnqnpha7tpesredxfbm646ag3ewmuncsvebhlyihzf25p5q7i\",\n    \"../../../common/persistence/JsonLd.ts\": \"bafkreiddk5efaccgesjlfld3wlajrxsxpvf6bxik2dyqxtfknk4kxmeva4\",\n    \"../../../common/persistence/Persistence.ts\": \"bafkreicszvi3w6vijncm5vk2rwsuzr3tvzyi65kwu22tdluwsjlnt2ikpm\",\n    \"../file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n    \"../file-system/ReadOnlyNodeStorage.ts\": \"bafkreickapailhjsmihdtapbxzo62xgk4obr5tgrgs5sywzwj44yry3uje\",\n    \"./NodeInstaller.ts\": \"bafkreibgpzp3hsbbqoo55jisfivbdhrye2evpxt7ou4hrgn5dnofougwii\",\n    \"./NodeNpmHook.ts\": \"bafkreiau3ac4nx4qdztobtxjqfnj3qke6kzdwnwuacqibk7ulzpblaa4qa\",\n    \"./NodeOFieldHook.ts\": \"bafkreig2dqwk76z5n4mj5grmwplfirmeqaej6mi3ahkdcqg6nb73qwvdfe\",\n    \"./NodeReleaseHook.ts\": \"bafkreibd4udrx4bo6dp4oapgqjyhdikb2vyiat2nand34zfs32d3jkprhm\",\n    \"./RunningOFieldHook.ts\": \"bafkreid25rvujo6sdqshxco3nhmrqthkfknxew4v3q4msuzjexaji6usou\",\n    \"./SeedbankFill.ts\": \"bafkreigwxw6yrxbhiv2mb4z5tihjqafj3g5kyepe577sqfsiknxqe6pyqq\"\n  },\n  \"purpose\": \"make loading work in Node.\",\n  \"intention\": \"realizes {@link Manu} over Node's module API, which Deno realizes too from 2.8, carrying its {@link ModuleHookChain} there: the {@link NodeReleaseHook}, {@link RunningOFieldHook}, {@link NodeOFieldHook} and {@link NodeNpmHook}. Its storage, which a Persistence reads, is a {@link ReadOnlyNodeStorage}; what an address needs and no store holds it fills through a {@link SeedbankFill}; it answers a type of a workbench a build registered from that {@link BuiltWorkbench}; it describes what it loads through {@link Descriptor} and {@link SmartObject.described}. Its model names the 0field it loads for.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"oField\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/loading/ModuleHookChain.descriptor.jsonld\",\n    \"../../../common/loading/Program.descriptor.jsonld\",\n    \"../../../common/0field/descriptor/Descriptor.descriptor.jsonld\",\n    \"../../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"../../../common/0field/workbench/BuiltWorkbench.descriptor.jsonld\",\n    \"../../../common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeFolder.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeStorage.descriptor.jsonld\",\n    \"NodeNpmHook.descriptor.jsonld\",\n    \"NodeOFieldHook.descriptor.jsonld\",\n    \"NodeReleaseHook.descriptor.jsonld\",\n    \"RunningOFieldHook.descriptor.jsonld\",\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"../../../common/persistence/JsonLd.descriptor.jsonld\",\n    \"NodeInstaller.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"hooks\",\n      \"readonly\": true,\n      \"type\": {\n        \"@id\": \"../../../common/loading/ModuleHookChain.descriptor.jsonld\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"start\",\n      \"documentation\": \"Registers the chain with `module.registerHooks`, once per process, after adding this kernel's hooks to it, then describes what builds carry ({@link NodeKernel.describeBuilds}), refused as that refuses. A request no hook answers goes to the environment's own resolution, but one in a scheme a hook names, which the chain refuses ({@link ModuleHookChain.resolveImport}).\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"started\",\n      \"readonly\": true,\n      \"documentation\": \"The one program a process is started with: the URL of the file the runtime was started with, and the words after it as the runtime received them; refused where it was started with no file.\",\n      \"type\": {\n        \"elementType\": {\n          \"@id\": \"../../../common/loading/Program.descriptor.jsonld\"\n        }\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"attach\",\n      \"documentation\": \"Refused: a process shows a SmartObject nowhere.\",\n      \"communicationPattern\": \"sync one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"_smartObject\",\n          \"type\": \"SmartObject\"\n        },\n        {\n          \"name\": \"where\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"void\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"anchor\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": \"string\",\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"storage\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"../file-system/ReadOnlyNodeStorage.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"classOf\",\n      \"documentation\": \"The class of the module a type IRI names, as the place resolves it — its default export, else the export named as its type — or, where a build registered the workbench it names, the class that build carries, from any place, refused, naming the type, where it carries none — walked as that one class's closure, whether or not the copy carrying it is described as a whole ({@link BuiltWorkbench.ready}): a listed sister class that is refused, or a listed descriptor the build lacks, leaves it answered, and a carried class whose own descriptor the build lacks is answered as one with no descriptor. Returned once it, and every class its descriptor reaches through its `extends` and `uses`, is described ({@link SmartObject.described}), each relation read from the module that names it, a build's carried text before any store; a class with no descriptor beside its module is described with nothing, and a module a `uses` names with no descriptor beside it — a contract its types come from — is passed over, unimported. Refused, naming the descriptor, where a descriptor it reads is refused ({@link Descriptor.read}) or names a relation no descriptor answers — a descriptor that is missing, or a base whose module has none —, where its module does not load or exports no SmartObject class of its name, and where a class is described already with other methods. A module that awaits this at its top level, for a type whose closure names that module, is never answered in Node 24.22.2, Bun 1.4.4 and Deno 2.9.8, that module imported through this kernel: each waits on the module's own evaluation, Node ending with code 13 a process that waits on nothing else. Overlapping explicit imports through this kernel of the same resolved module URL share one running import promise. In Deno 2.9.8, reaching a module still in its top-level await can fail where another module's top-level await settles between the imports, its evaluation begun outside this kernel — the sequence denoland/deno#37259 reproduces — or as the static dependency of a module this kernel imports — denoland/deno#37261's —, refused then, naming its descriptor and module; a module already evaluated, as a finished static import leaves it, is not affected.\",\n      \"communicationPattern\": \"async two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"type\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"place\",\n          \"type\": \"string\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"unknown\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"fill\",\n      \"documentation\": \"Fills, through a {@link SeedbankFill}, first the release the address names by a 0field IRI where no store or working tree holds it, with all it uses, so the address locates; then every release the model at the address names by a 0field IRI and no store or working tree holds — its `@context`, its `@type`, a term its `@context` defines read through it once that is laid out, and each `{\\\"@id\\\"}` it references — and every release those use, as the `uses` and `realizes` of the descriptors the stores hold say, all the way down; a plain string is data and fills nothing, and its own `@id`, an npm package, a branch and a data ref — what no installer installs, a release being what it installs — are left to restoring, as is a `{\\\"@id\\\"}` naming a ref of the repository that holds the model — by the `@id` of its `workbench.jsonld`, else by its `origin` — which git reads there. Where the address is a module's `file:` URL, it fills, the same way, what the descriptor beside that module uses and realizes, a relative path read within the folder of the nearest `workbench.jsonld` above it, or its own folder where none is. Nothing where each is held, or where no model or descriptor is there; refused, naming the file, where a descriptor it reads is no JSON object. What a build registered through {@link BuiltWorkbench.use} counts as held, and so does the tree a program mounted through `MountedWorkbench.use`, which the {@link NodeOFieldHook} finds for an IRI naming it with no ref.\",\n      \"communicationPattern\": \"async one-way\",\n      \"parameters\": [\n        {\n          \"name\": \"address\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"typeName\": \"Promise\",\n        \"typeArguments\": [\n          \"void\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeNpmHook.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeNpmHook.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreiau3ac4nx4qdztobtxjqfnj3qke6kzdwnwuacqibk7ulzpblaa4qa\",\n  \"reads\": {\n    \"../../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../../common/0field/npm/BareSpecifier.ts\": \"bafkreiekx3bu7lpfspejhxgsooc63mldqpg3f67uvel563wrcbaien65t4\",\n    \"../../../common/0field/npm/CommonJsModule.ts\": \"bafkreid4hr6uql4ofoaaifcyafkqoxkdwisbgqnfv3bqfr56zs3j4o2jje\",\n    \"../../../common/0field/npm/PackageManifest.ts\": \"bafkreifmprbvjhyz4tioibxlxbjwq7cnjm37pd4rfmagznrkf5ehb5n3cq\",\n    \"../../../common/0field/seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n    \"./NodeStores.ts\": \"bafkreihtuu654xr3jg36jmbdeyrwbnyloc4s2vm5q23pyeaovarszqp4ou\"\n  },\n  \"purpose\": \"load an npm package from the store on this host's disk, without `node_modules`.\",\n  \"intention\": \"realizes {@link ModuleHook} for `0field://npm/…` and for the bare and `#…` imports a stored package makes, over Node's API — {@link NodeStores}, {@link ReadOnlyNodeFolder}, `node:path`, `node:module` — which Node, Deno and Bun all implement. It reads a package through its {@link PackageManifest} and the dependencies the `uses` of its descriptor, `<version>.descriptor.jsonld` beside its version, names, a specifier as an {@link OFieldIri} or a {@link BareSpecifier}, a version through {@link Releases}, and hands a stored CommonJS module on through a {@link CommonJsModule}.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"conditions\",\n            \"documentation\": \"The habitat's export conditions, read beside `import` and `default` in the package's own order.\",\n            \"type\": {\n              \"elementType\": \"string\"\n            }\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"../../../common/0field/npm/BareSpecifier.descriptor.jsonld\",\n    \"../../../common/0field/npm/PackageManifest.descriptor.jsonld\",\n    \"../../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Releases.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeFolder.descriptor.jsonld\",\n    \"NodeStores.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"stored\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"A file inside a stored package below a store: `/npm/<name>/<version>/package/…`, naming the package's name and version.\",\n      \"type\": \"RegExp\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"\\\"npm\\\"\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"schemes\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The stored file an import names: `0field://npm/…` by its version — the latest release without one, the highest within a range — a bare import by the exact version its package's descriptor names in `uses`, or its own version where it names the importing package itself, and a `#…` import by the `imports` of the `package.json` governing the importing file; the {@link PackageManifest} picks the file, but for the entry of a package without exports, which is found as Node finds its `main` within the package: a candidate outside it is passed over, where Node would load it. A builtin it passes on.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"load\",\n      \"documentation\": \"A stored file's source and its format — never guessed by the runtime's own loader, which takes a `.js` file for ESM or CommonJS inconsistently across habitats. `.mjs` is always `module`, `.cjs` always `commonjs`, `.json` always `json`; a `.js` file follows the nearest `package.json` above it within its package — a package bundled inside another governs its own files, as Node reads it — or, where that names no `type`, whether it compiles as CommonJS, as Node's own newer detection does for a file no `package.json` governs.\\n\\nA stored CommonJS module is handed on as the ES module a {@link CommonJsModule} stands in with, the same in every habitat, its `require`s resolved here as Node's are: by the `require` condition, a relative one by Node's file rules. A stored ES module's `import.meta.resolve(…)` is answered here too, as its import would be: the call is rewritten in its source, as Deno and Bun answer it themselves, past every hook.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"ModuleSource\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"looksLikeModule\",\n      \"static\": true,\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"source\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": \"boolean\",\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeOFieldHook.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeOFieldHook.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreig2dqwk76z5n4mj5grmwplfirmeqaej6mi3ahkdcqg6nb73qwvdfe\",\n  \"reads\": {\n    \"../../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../../common/0field/seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n    \"../../../common/0field/seedbank/Tags.ts\": \"bafkreib3h5h254ystfsxrsma6kncvp6wxbsini6mnm7f5dxixn6posxmuq\",\n    \"../../../common/0field/workbench/MountedWorkbench.ts\": \"bafkreibq2qtsnm43bn7iuih63cscygqrle7sjn6obvezetdq6nqepixuly\",\n    \"../../../common/0field/workbench/Workbench.ts\": \"bafkreicbiht3wxuvfyzetzottg5juuxqe7fj42jmkeeqolrmqqvxtlpy64\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\",\n    \"./NodeStores.ts\": \"bafkreihtuu654xr3jg36jmbdeyrwbnyloc4s2vm5q23pyeaovarszqp4ou\"\n  },\n  \"purpose\": \"load a SmartObject by its 0field IRI from this host's disk.\",\n  \"intention\": \"realizes {@link ModuleHook} for the `0field` scheme over Node's API — {@link NodeStores}, {@link ReadOnlyNodeFolder} — which Node, Deno and Bun all implement, leaving to the runtime loading the file it resolves. It reads a URI as an {@link OFieldIri}, a range through {@link Releases}, a branch from the {@link Workbench} the importing file belongs to, a URI naming no ref of a {@link MountedWorkbench} from its folder, and a tag, or a URI naming no ref, by the {@link Tags} of each store.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"realPaths\",\n            \"optional\": true,\n            \"documentation\": \"Whether its runtime loads a `file:` URL it resolves itself by its real path, every link on the way followed.\",\n            \"type\": \"boolean\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"../../../common/0field/workbench/Workbench.descriptor.jsonld\",\n    \"../../../common/0field/workbench/MountedWorkbench.descriptor.jsonld\",\n    \"../../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Releases.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Tags.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeFolder.descriptor.jsonld\",\n    \"NodeStores.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"\\\"0field\\\"\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"schemes\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The file a 0field IRI names: a tag or a sha from the stores, a range as the highest release of every store's tags within it; a branch from the {@link Workbench} the importing file belongs to. Named with no ref, the importing file's own workbench is the working tree it stands in, then a workbench the running program mounted, a {@link MountedWorkbench}, is its folder, then the branch that {@link Workbench} checks out names it; elsewhere no ref, or `latest`, is the latest release the stores hold. `0field://npm/…` it passes on, and so a file its tree lacks; a tree this host lacks it refuses, naming where it looked.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"tree\",\n      \"documentation\": \"The tree a 0field IRI names on this host, as {@link NodeOFieldHook.resolve} finds it, whatever its subpath; refused, naming where it looked, where there is none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": \"Folder\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"find\",\n      \"documentation\": \"The tree a 0field IRI names on this host, as {@link NodeOFieldHook.tree} finds it; none where this host holds none.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeReleaseHook.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeReleaseHook.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreibd4udrx4bo6dp4oapgqjyhdikb2vyiat2nand34zfs32d3jkprhm\",\n  \"reads\": {\n    \"../../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\",\n    \"../file-system/ReadOnlyNodeFile.ts\": \"bafkreid2qfmd7bzcehfbhwaxfzoo4p3io4lhabnk54zzd3mopjcahilada\",\n    \"../file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\"\n  },\n  \"purpose\": \"run every SmartObject of a process on the one 0field that started it.\",\n  \"intention\": \"realizes {@link ModuleHook} over this host's disk, for the 0field a SmartObject carries as released.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"running\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../file-system/ReadOnlyNodeFile.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"banner\",\n      \"static\": true,\n      \"readonly\": true,\n      \"documentation\": \"The first line of a released 0field.\",\n      \"type\": \"\\\"// @ts-self-types=\\\\\\\"./0field.d.ts\\\\\\\"\\\"\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"\\\"0field\\\"\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"The running 0field its model names, for a carried release a file on disk imports: a `0field.js` whose first line is the {@link NodeReleaseHook.banner}, ended by LF or CRLF and after a byte order mark a checkout may write. So both extend the same SmartObject and nothing starts twice. Any other file of that name is no release, and passes on.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n",
			"habitats/node/loading/NodeStores.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"NodeStores.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreihtuu654xr3jg36jmbdeyrwbnyloc4s2vm5q23pyeaovarszqp4ou\",\n  \"reads\": {\n    \"../../../common/0field/seedbank/Stores.ts\": \"bafkreigwxzakefqe3eqwlfqlxjgqkfzsytkwe4on3nnezfdcpekfkzj5m4\",\n    \"../../../common/0field/seedbank/Tags.ts\": \"bafkreib3h5h254ystfsxrsma6kncvp6wxbsini6mnm7f5dxixn6posxmuq\",\n    \"../../../common/file-system/Entry.ts\": \"bafkreidrwe4cjcgjhucgzhfkhhzfvdf2zd2eyzdiih6a7zb3afbqv4ewzu\",\n    \"../../../common/file-system/File.ts\": \"bafkreiabtgwhw3kqmmc4xg4pmbuir3z4d2mhqf4kenutulpobzvyojliie\",\n    \"../../../common/file-system/Folder.ts\": \"bafkreib3o7jx4yqnybwzk3h2w4e4bdlasonk4oluefrhjne5pqcrshk7yq\",\n    \"../file-system/ReadOnlyNodeFolder.ts\": \"bafkreig2tpehtj6dq5htvm7xhtifi2lws3giripqownkh6p46ixur6yxxy\"\n  },\n  \"purpose\": \"find the stores of the seedbank of the host this process runs on, in the order they are read, and the workbenches they hold.\",\n  \"intention\": \"realizes {@link Stores} over Node's API — `process.env`, `os.homedir()`, `fs.statSync`, {@link ReadOnlyNodeFolder.native} — which Node, Deno and Bun all implement; {@link NodeStores.of} reads the host into its {@link StoresModel}, and every store it hands out is a {@link ReadOnlyNodeFolder}. It uses each workbench's {@link Tags}.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"name\": \"StoresModel\",\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"platform\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"oFieldHome\",\n            \"optional\": true,\n            \"documentation\": \"`OFIELD_HOME`, when set and not empty.\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"home\",\n            \"type\": \"string\"\n          },\n          {\n            \"kind\": \"property\",\n            \"name\": \"programData\",\n            \"optional\": true,\n            \"documentation\": \"Windows' `%ProgramData%`, when set.\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/file-system/Entry.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Tags.descriptor.jsonld\",\n    \"../file-system/ReadOnlyNodeFolder.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"method\",\n      \"name\": \"of\",\n      \"static\": true,\n      \"documentation\": \"The stores of this host, found from its platform, its home folder and `env`.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"env\",\n          \"type\": \"Record<string, string | undefined>\",\n          \"optional\": true\n        }\n      ],\n      \"returnType\": {\n        \"@id\": \"NodeStores.descriptor.jsonld\"\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"all\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"Folder\"\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"own\",\n      \"readonly\": true,\n      \"type\": \"Folder\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"shared\",\n      \"readonly\": true,\n      \"type\": {\n        \"types\": [\n          \"Folder\",\n          \"undefined\"\n        ]\n      }\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"workbenches\",\n      \"readonly\": true,\n      \"type\": {\n        \"elementType\": \"string\"\n      }\n    }\n  ]\n}\n",
			"habitats/node/loading/RunningOFieldHook.descriptor.jsonld": "{\n  \"@context\": \"0field://metatrom-ag/Descriptor/workbench.jsonld\",\n  \"@id\": \"RunningOFieldHook.descriptor.jsonld\",\n  \"@type\": \"Descriptor\",\n  \"cid\": \"bafkreid25rvujo6sdqshxco3nhmrqthkfknxew4v3q4msuzjexaji6usou\",\n  \"reads\": {\n    \"../../../common/0field/OFieldIri.ts\": \"bafkreiccy6isfllace3cpfso5bnyy7nvnnhvzmrwiuwmyqwb7tkoacjp6m\",\n    \"../../../common/0field/seedbank/Releases.ts\": \"bafkreigbau7my3jnyhzdzqscymoimsyuddkq2m6cs4swpmkphsd53glh4a\",\n    \"../../../common/0field/workbench/BuiltWorkbench.ts\": \"bafkreibhxy4363re6ucmapee4scduhv75fgng652gp6mermcmbgcm7sope\",\n    \"../../../common/loading/ModuleHookChain.ts\": \"bafkreih57kq2ffo3uwfwpg3af5mee4sbevw3puohxoeos6sgzcq4aykcka\"\n  },\n  \"purpose\": \"a SmartObject that imports one of the running 0field's own classes at a range that 0field satisfies runs on that very class, rather than on a second copy of its workbench loaded beside it.\",\n  \"intention\": \"realizes {@link ModuleHook} for the 0field its model names as running, put by {@link NodeKernel} right after {@link NodeReleaseHook}, so Deno and Bun take it too. It answers what {@link BuiltWorkbench.ofRunning} registered for that 0field and {@link BuiltWorkbench.of} names — the rule {@link NodeKernel.classOf} reads by — and passes every other specifier on to the hooks after it.\",\n  \"extends\": {\n    \"expression\": \"SmartObject\",\n    \"typeArguments\": [\n      {\n        \"members\": [\n          {\n            \"kind\": \"property\",\n            \"name\": \"running\",\n            \"type\": \"string\"\n          }\n        ]\n      }\n    ]\n  },\n  \"uses\": [\n    \"../../../common/0field/OFieldIri.descriptor.jsonld\",\n    \"../../../common/0field/seedbank/Releases.descriptor.jsonld\",\n    \"../../../common/0field/workbench/BuiltWorkbench.descriptor.jsonld\"\n  ],\n  \"constructors\": [],\n  \"members\": [\n    {\n      \"kind\": \"property\",\n      \"name\": \"name\",\n      \"readonly\": true,\n      \"type\": \"\\\"running 0field\\\"\"\n    },\n    {\n      \"kind\": \"property\",\n      \"name\": \"schemes\",\n      \"readonly\": true,\n      \"type\": \"string[]\"\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"resolve\",\n      \"documentation\": \"A URL of its own for a 0field IRI that names the running 0field's own workbench at a range — one the release its build shows satisfies, as {@link BuiltWorkbench.of} answers it — with a `.ts` subpath at which that registration carries a SmartObject class; none for any other specifier, an exact version, a sha, a branch, no ref and `latest` among them.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"specifier\",\n          \"type\": \"string\"\n        },\n        {\n          \"name\": \"_parentURL\",\n          \"type\": {\n            \"types\": [\n              \"string\",\n              \"undefined\"\n            ]\n          }\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"string\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    },\n    {\n      \"kind\": \"method\",\n      \"name\": \"load\",\n      \"documentation\": \"The module at a URL {@link RunningOFieldHook.resolve} gave: the registered class, by default and by its name.\",\n      \"communicationPattern\": \"sync two-way\",\n      \"parameters\": [\n        {\n          \"name\": \"url\",\n          \"type\": \"string\"\n        }\n      ],\n      \"returnType\": {\n        \"types\": [\n          \"ModuleSource\",\n          \"undefined\"\n        ]\n      },\n      \"system\": true\n    }\n  ]\n}\n"
		},
		running,
		release: "0.111.1"
	});
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/common/file-system/File.ts
/** Whether an {@link Entry} is a {@link File} — by the member only a `File` declares. */
function isFile(entry) {
	return "read" in entry;
}
//#endregion
//#region dependencies/metatrom-ag/Manu/main/0field.ts
var __rewriteRelativeImportExtension = function(path, preserveJsx) {
	if (typeof path === "string" && /^\.\.?\//.test(path)) return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
		return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
	});
	return path;
};
/**
* Purpose: the 0field — an operating system interface that works in
* any environment.
*
* Intention: follows the Imago strategy — every part fits into what already
* exists. It speaks to the {@link Manu} each habitat realizes —
* {@link NodeKernel}, {@link DenoKernel}, {@link BunKernel}, {@link BrowserKernel} — and knows only
* that contract; it runs each {@link Program} its realm was started with —
* a process's file, a tab's script tags — and every program run beside
* them, each with its own address and words, shows one that is no
* {@link View} in the View its program names, and speaks to every
* SmartObject that carries this file as released and takes from its
* exports what it builds on, the realm's
* {@link persistence} and the kernel's {@link ModuleHookChain} among them,
* and the {@link ModuleHook} a hook written outside this tree realizes. It
* hands itself to {@link registerOwnBuild}, so a build of it registers its
* own workbench before it starts.
*/
var OField = class OField extends TypedSmartObject {
	#programs = /* @__PURE__ */ new Set();
	#told = /* @__PURE__ */ new WeakSet();
	#failures = "causes";
	/**
	* Starts the kernel of this habitat — any other environment is named as not implemented yet —, awaits the check of
	* every copy a build registered until then, one registered while it waits among them
	* ({@link BuiltWorkbench.describedBeforePrograms}) — where one is refused, or a binding is refused until then, says
	* each refusal once, begins no program
	* and rejects {@link words} with an AggregateError of the refusals, {@link started} settling as after a program that
	* failed to start; a copy registered later that is refused is said once, the programs running on —, then each program the
	* realm was started with, in order, as {@link OField.run} runs one, the first hearing the words {@link words}
	* resolves to, and waits until each one's start has finished; {@link words} resolves to none where the realm names
	* no program. A test is no program; its runner runs it. The started file imports {@link SmartObject} from here, and
	* so starts the 0field by being run.
	*/
	async start() {
		let kernel;
		try {
			kernel = this.#kernel();
			await kernel.start();
		} catch (error) {
			loaded.reject(error);
			throw error;
		}
		loaded.resolve(kernel);
		const refusals = await BuiltWorkbench.describedBeforePrograms((error) => this.#say(error));
		if (refusals.length > 0) {
			for (const refused of refusals) this.#fail(refused);
			return heard.reject(new AggregateError(refusals, "the 0field begins no program, as a build it carries is refused"));
		}
		const programs = kernel.started;
		const [first] = programs;
		if (first === void 0) return heard.resolve([]);
		if (OField.#isTest(first.model.address)) return heard.resolve(first.model.words);
		try {
			const workbench = OField.#workbenchOf(first.model.address);
			if (workbench !== void 0) {
				this.#failures = workbench.failures;
				await OField.#useHooks(workbench, kernel.hooks);
			}
		} catch (error) {
			return this.#fail(error);
		}
		const begun = [];
		for (const program of programs) try {
			await this.#begin(program, program === first ? heard.resolve : () => {});
			begun.push(program.finished);
		} catch (error) {
			this.#fail(error);
		}
		await Promise.allSettled(begun);
	}
	/**
	* Runs one more program in the running kernel, beside every other, once the kernel has started, and hands it out as
	* it begins; its {@link Program.finished} settles once its start has finished. The address is a URL, a 0field IRI
	* resolved from the started file's place as its imports are, or a path read from that place; a test file, or an
	* address or a view on a data ref, is refused before anything begins, naming it. The program is the model its
	* file names by a default export that is a `URL` or a 0field IRI string, restored through {@link persistence}, hearing every word; or the
	* file's default export, a {@link SmartObject} class created without arguments, or, where the first word is a
	* model's address, that model restored through {@link persistence} where it is the exported class's and refused
	* otherwise, hearing the words after it. Where the file lacks such an export, the starter's error names the file.
	* Where `attach` names a place, the habitat shows the SmartObject there before it starts, as its kernel attaches;
	* only then, where `view` names a file, read as the address is, a SmartObject that is no {@link View} is shown in that file's
	* default export, created without arguments, refused, naming the file, where it exports no View; a View shows as
	* itself. Before it locates the file, it fills the stores with the release a 0field IRI address names, before it imports
	* the file, with what the descriptor beside that file uses, and before
	* it restores a model, with the release its 0field IRI names and what the model names, as {@link Manu.fill} fills them — through GitHub where a
	* store lacks one. Where its start fails, the 0field reports it as it reports a started program's, and fails the
	* process, whether or not the caller awaits {@link Program.finished} and handles the failure.
	*/
	async run(address, { words = [], attach, view } = {}) {
		const kernel = await loaded.promise;
		if (OField.#isTest(address)) throw new Error(`a test is run by its runner, not as a program: ${address}`);
		const named = OFieldIri.of(address);
		if (named !== void 0 && !OFieldIri.isDataRef(named.model.ref)) await kernel.fill(address);
		const program = new Program({
			address: kernel.hooks.locate(address, kernel.anchor()),
			words,
			...attach === void 0 ? {} : { attach },
			...view === void 0 ? {} : { view: kernel.hooks.locate(view, kernel.anchor()) }
		});
		await this.#begin(program, () => {});
		return program;
	}
	/** The programs it runs, in the order they began. */
	get programs() {
		return [...this.#programs];
	}
	/** The program running a SmartObject; none for a SmartObject no program runs. */
	programOf(smartObject) {
		return this.programs.find((program) => program.smartObject === smartObject);
	}
	static async #viewOf(started, address) {
		const exported = (await import(__rewriteRelativeImportExtension(address))).default;
		const isView = typeof exported === "function" && exported.prototype instanceof TypedView;
		const asked = isView ? exported.viewOf : void 0;
		if (typeof asked === "function") return asked.call(exported, started);
		if (started instanceof TypedView) return started;
		if (!isView) throw new Error(`the view it names exports no View by default: ${address}`);
		const view = new exported();
		view.show(started);
		return view;
	}
	static #workbenchOf(address) {
		if (!address.startsWith("file:")) return void 0;
		return Workbench.above(ReadOnlyNodeFolder.fromUrl(address).parent);
	}
	static async #useHooks(workbench, chain) {
		const root = `${ReadOnlyNodeFolder.urlOf(ReadOnlyNodeFolder.native(workbench.path))}/`;
		for (const hook of workbench.hooks) try {
			const { default: Hook } = await import(__rewriteRelativeImportExtension(chain.locate(hook, root)));
			chain.use(new Hook(chain));
		} catch (error) {
			console.warn(`the hook ${hook} named in ${workbench.path}/workbench.jsonld is not in use: ${error.message}`);
		}
	}
	static #isTest(address) {
		return /\.test\.[^/]+$/.test(address);
	}
	async #begin(program, hear) {
		const { address, words: said } = program.model;
		await (await loaded.promise).fill(address);
		const exported = (await import(__rewriteRelativeImportExtension(address))).default;
		const lacks = (fault) => /* @__PURE__ */ new Error(`${fault}: ${address}`);
		let started;
		let heard;
		const named = exported instanceof URL ? exported.href : typeof exported === "string" && OFieldIri.of(exported) ? exported : void 0;
		if (named !== void 0) {
			heard = said;
			hear(heard);
			await (await loaded.promise).fill(named);
			started = await persistence.restore(named);
		} else {
			const [model, ...after] = said;
			heard = after;
			hear(heard);
			if (!TypedSmartObject.isClass(exported)) throw lacks("the started file exports no SmartObject by default");
			if (model === void 0 && exported.length > 0) throw lacks("the SmartObject it exports needs arguments to be created");
			if (model !== void 0) await (await loaded.promise).fill(model);
			started = model === void 0 ? new exported() : await persistence.restore(model);
			if (!(started instanceof exported)) throw lacks(`${model} restores as a ${started.constructor.name}, not the SmartObject it exports`);
		}
		const { attach, view } = program.model;
		if (attach !== void 0) {
			const shown = view === void 0 ? started : await OField.#viewOf(started, view);
			(await loaded.promise).attach(shown, attach);
		}
		if (this.#programs.size === 0) this.#listen();
		this.#programs.add(program);
		program.begin(started, heard);
		program.finished.catch((error) => this.#fail(error));
	}
	#fail(error) {
		if (typeof error === "object" && error !== null) {
			if (this.#told.has(error)) return;
			this.#told.add(error);
		}
		this.#say(error);
		const process = globalThis.process;
		if (process !== void 0) process.exitCode = 1;
	}
	#say(error) {
		if (globalThis.process === void 0 || this.#failures === "stacks") return console.error(error);
		console.error(error instanceof Error ? error.message : error);
		for (let cause = error instanceof Error ? error.cause : void 0; cause !== void 0; cause = cause instanceof Error ? cause.cause : void 0) console.error("caused by:", cause instanceof Error ? cause.message : cause);
	}
	#listen() {
		const process = globalThis.process;
		if (typeof process?.on !== "function") return;
		let stopping = false;
		for (const [signal, code] of [["SIGINT", 130], ["SIGTERM", 143]]) process.on(signal, async () => {
			if (stopping) process.exit(code);
			stopping = true;
			await Promise.all(this.programs.map(async (program) => {
				try {
					await program.stop();
				} catch (error) {
					this.#say(error);
				}
			}));
			process.exit(code);
		});
	}
	#kernel() {
		const realm = globalThis;
		const running = { oField: here };
		const notImplemented = (environment) => /* @__PURE__ */ new Error(`the 0field is not implemented for this environment yet: ${environment}`);
		const serviceWorker = realm.ServiceWorkerGlobalScope;
		if (typeof serviceWorker === "function" && realm.self instanceof serviceWorker) throw notImplemented("ServiceWorker");
		const worker = realm.WorkerGlobalScope;
		if (typeof worker === "function" && realm.self instanceof worker) throw notImplemented("WebWorker");
		if (realm.window?.document !== void 0) return new BrowserKernel(running);
		if (realm.Deno !== void 0) return new DenoKernel(running);
		if (realm.Bun !== void 0) return new BunKernel(running);
		if (typeof realm.process?.versions?.node === "string") return new NodeKernel(running);
		throw new Error("the 0field did not detect its environment");
	}
};
const here = import.meta.url;
const loaded = Promise.withResolvers();
loaded.promise.catch(() => {});
const heard = Promise.withResolvers();
loaded.promise.catch((error) => heard.reject(error));
/**
* The realm's one {@link Persistence}, over the kernel once it loads; every relation restores by it. An address is
* a 0field IRI, a path or a URL — in a process a `file:` URL, in a tab one it fetches.
*/
const persistence = new Persistence(loaded.promise);
Relation.use(persistence);
/**
* The words the first program the realm was started with hears — a process's file, a tab's first tag naming one —
* available once its file is read and before it runs, so `start()` can await them. Where its file names its model,
* they are every word it was given; otherwise those after the model's address: `node Cli.ts cli.jsonld --help` hears
* `['--help']`; none where the realm names no program. Await them in `start()`, never at a module's top level, which
* the started file's import is still waiting on.
*/
const words = heard.promise;
words.catch(() => {});
/**
* The kernel's {@link ModuleHookChain}, available once the kernel has started and before the program runs, so
* `start()` can await it where awaiting {@link started} would wait on itself.
*/
const hooks = loaded.promise.then((kernel) => kernel.hooks);
hooks.catch(() => {});
registerOwnBuild(OField, here);
/** The one {@link OField} of this realm, which runs every program; loading this file starts it. */
const oField = new OField();
/**
* The kernel, once the start has run its course: each program the realm was started with has finished its start, or
* none began, as a build registered before them was refused. It settles whether those starts succeeded or not — a
* failure is said on the console and, where a process runs, leaves its exit code 1 —, so it shows the start ended, never that it
* succeeded; rejected only where the kernel itself does not start, with its error. Never awaited here, as a service
* worker forbids top-level await.
*/
const started = oField.start().then(() => loaded.promise);
//#endregion
export { BuiltWorkbench, Entry, GitNotes, GitRepository, GitSnapshot, ModuleHookChain, MountedWorkbench, NodeStores, OField, OFieldIri, Persistence, Program, ReadOnlyGitFolder, ReadOnlyNodeFile, ReadOnlyNodeFolder, ReadOnlyNodeStorage, Relation, RelationList, RelationMap, RelationSet, Releases, RootedTreeNode, TypedSmartObject as SmartObject, StringMap, TypedView as View, Workbench, hooks, isFile, isFolder, isTerm, oField, persistence, started, termOf, words };
