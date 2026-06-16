export enum NaputShape {
	O = 'O',
	B = 'B',
	J = 'J',
	V = 'V',
	P = 'P',
	L = 'L',
	K = 'K',
	X = 'X',
	W = 'W',
	R = 'R',
	N = 'N',
	M = 'M'
}

export const IMAGE_PATHS = {
	n: {
		O: './O.svg',
		B: './B.svg',
		J: './J.svg',
		V: './V.svg',
		P: './P.svg',
		L: './L.svg',
		K: './K.svg',
		X: './X.svg',
		W: './W.svg',
		R: './R.svg',
		N: './N.svg',
		M: './M.svg'
	},
	q: {
		O: './Oq.svg',
		B: './Bq.svg',
		J: './Jq.svg',
		V: './Vq.svg',
		P: './Pq.svg',
		L: './Lq.svg',
		K: './Kq.svg',
		X: './Xq.svg',
		W: './Wq.svg',
		R: './Rq.svg',
		N: './Nq.svg',
		M: './Mq.svg'
	}
};

const IMAGES: {
	n: { [key in NaputShape]?: HTMLImageElement };
	q: { [key in NaputShape]?: HTMLImageElement };
} = {
	n: {},
	q: {}
};

export enum NaputLocation {
	L1 = '1',
	L2 = '2',
	L3 = '3',
	L4 = '4',
	L5 = '5',
	L6 = '6',
	L12 = '12',
	L14 = '14'
}

export enum NaputDirection {
	JUO = 'üo',
	JUN = 'ün',
	JUR = 'ür',
	A = 'a',
	NR = 'nr',
	NA = 'na',
	Q = 'q',
	ON = 'on',
	OA = 'oa',
	OJU = 'oü'
}

export enum NaputMovement {
	RUZ = '',
	MJU = 'mü',
	MA = 'ma',
	MO = 'mo',
	MR = 'mr',
	MN = 'mn',
	MQ = 'mq',
	SV = 'sv',
	SE = 'se',
	FE = 'fe',
	FV = 'fv',
	TH = 'th',
	MM = 'mm'
}

export class NaputMoga {
	public static fromString(str: string) {
		const match =
			/(([OQJVPLKXWRNMB])(üo|ün|ür|a|nr|na|q|on|oa|oü)?(\d{1,2})?(mü|ma|mo|mr|mn|mq|sv|se|fe|fv|th|mm)?\+)?(([OQJVPLKXWRNMB])(üo|ün|ür|a|nr|na|q|on|oa|oü)?(\d{1,2})?(mü|ma|mo|mr|mn|mq|sv|se|fe|fv|th|mm)?)?/.exec(
				str
			);

		if (!match) {
			return [null, null];
		}

		const rawShapeLeft = match[2] as NaputShape | NaputShape.O;
		const rawDirectionLeft = match[3] as NaputDirection | NaputDirection.NR;
		const rawLocationLeft = match[4] as NaputLocation | NaputLocation.L2;
		const rawMovementLeft = match[5] as NaputMovement | NaputMovement.RUZ;
		const leftMoga = match[1]
			? new NaputMoga(rawShapeLeft, rawLocationLeft, rawDirectionLeft, rawMovementLeft)
			: null;

		const rawShapeRight = match[7] as NaputShape | NaputShape.O;
		const rawDirectionRight = match[8] as NaputDirection | NaputDirection.NR;
		const rawLocationRight = match[9] as NaputLocation | NaputLocation.L2;
		const rawMovementRight = match[10] as NaputMovement | NaputMovement.RUZ;
		const rightMoga = match[6]
			? new NaputMoga(rawShapeRight, rawLocationRight, rawDirectionRight, rawMovementRight)
			: null;

		return [leftMoga, rightMoga];
	}

	constructor(
		public shape: NaputShape = NaputShape.O,
		public location: NaputLocation = NaputLocation.L2,
		public direction: NaputDirection = NaputDirection.NR,
		public movement: NaputMovement = NaputMovement.RUZ
	) {}

	getPosition(): { x: number; y: number; z: number } {
		if (this.location === NaputLocation.L1) {
			return { x: 1, y: 1, z: 1 };
		} else if (this.location === NaputLocation.L2) {
			return { x: 0.2, y: 0, z: 1 };
		} else if (this.location === NaputLocation.L3) {
			return { x: 1, y: -1.5, z: 1 };
		} else if (this.location === NaputLocation.L4) {
			return { x: 0.5, y: -3, z: 1 };
		} else if (this.location === NaputLocation.L5) {
			return { x: 1, y: -4, z: 1 };
		} else if (this.location === NaputLocation.L6) {
			return { x: 1, y: -5, z: 1 };
		} else if (this.location === NaputLocation.L12) {
			return { x: -1, y: 0, z: -1 };
		} else if (this.location === NaputLocation.L14) {
			return { x: -1, y: -3, z: -1 };
		} else {
			return { x: 0, y: 0, z: 0 };
		}
	}

	getDirectionVector(): { roll: number; yaw: number; pitch: number } {
		if (this.direction === NaputDirection.JUO) {
			return { roll: 0, yaw: 0, pitch: 0 };
		} else if (this.direction === NaputDirection.JUN) {
			return { roll: 0, yaw: (-Math.PI / 5) * 2, pitch: 0 };
		} else if (this.direction === NaputDirection.JUR) {
			return { roll: 0, yaw: -Math.PI, pitch: 0 };
		} else if (this.direction === NaputDirection.A) {
			return { roll: Math.PI, yaw: -Math.PI, pitch: 0 };
		} else if (this.direction === NaputDirection.NR) {
			return { roll: Math.PI / 2, yaw: -Math.PI, pitch: 0 };
		} else if (this.direction === NaputDirection.NA) {
			return { roll: Math.PI / 2, yaw: (-Math.PI / 5) * 3, pitch: 0 };
		} else if (this.direction === NaputDirection.Q) {
			return { roll: -Math.PI / 2, yaw: 0, pitch: 0 };
		} else if (this.direction === NaputDirection.ON) {
			return { roll: -Math.PI / 2, yaw: 0, pitch: (Math.PI / 5) * 3 };
		} else if (this.direction === NaputDirection.OA) {
			return { roll: 0, yaw: 0, pitch: (Math.PI / 5) * 3 };
		} else if (this.direction === NaputDirection.OJU) {
			return { roll: 0, yaw: -Math.PI, pitch: (Math.PI / 5) * 3 };
		} else {
			return { roll: 0, yaw: 0, pitch: 0 };
		}
	}
}

export class NaputChange {
	constructor(
		public from: NaputMoga = new NaputMoga(),
		public to: NaputMoga = new NaputMoga()
	) {}
}

function getZMultiplier(z: number): number {
	return Math.exp(z / 10);
}

function lerp(start: number, end: number, t: number): number {
	return start + (end - start) * t;
}

export class Naput {
	private moga: NaputMoga = new NaputMoga();

	private x: number = 0;
	private y: number = 0;
	private z: number = 0;
	private yaw: number = 0;
	private roll: number = 0;
	private pitch: number = 0;

	private targetX: number = 0;
	private targetY: number = 0;
	private targetZ: number = 0;
	private targetYaw: number = 0;
	private targetRoll: number = 0;
	private targetPitch: number = 0;

	constructor(private isRightHand: boolean = false) {}

	setMoga(moga: NaputMoga) {
		this.moga = moga;

		const position = moga.getPosition();
		this.targetX = position.x;
		this.targetY = position.y;
		this.targetZ = position.z;

		const direction = moga.getDirectionVector();
		this.targetYaw = direction.yaw;
		this.targetRoll = direction.roll;
		this.targetPitch = direction.pitch;
	}

	tick() {
		this.x = lerp(this.x, this.targetX, 0.1);
		this.y = lerp(this.y, this.targetY, 0.1);
		this.z = lerp(this.z, this.targetZ, 0.1);
		this.yaw = lerp(this.yaw, this.targetYaw, 0.1);
		this.roll = lerp(this.roll, this.targetRoll, 0.1);
		this.pitch = lerp(this.pitch, this.targetPitch, 0.1);
	}

	render(context: CanvasRenderingContext2D, x: number, y: number, size: number) {
		if (!IMAGES.n[this.moga.shape] || !IMAGES.q[this.moga.shape]) {
			IMAGES.n[this.moga.shape] = new Image();
			IMAGES.n[this.moga.shape]!.src = IMAGE_PATHS.n[this.moga.shape];
			IMAGES.q[this.moga.shape] = new Image();
			IMAGES.q[this.moga.shape]!.src = IMAGE_PATHS.q[this.moga.shape];
		}

		const nImage = IMAGES.n[this.moga.shape];
		const qImage = IMAGES.q[this.moga.shape];
		const drawSize = size * getZMultiplier(this.z);
		const dx = (this.x * size * getZMultiplier(this.z)) / 2;
		const dy = (this.y * size * getZMultiplier(this.z)) / 2;

		let image = nImage!;
		const rotatedImage = document.createElement('canvas');
		rotatedImage.width = image.width;
		rotatedImage.height = image.height;
		const rotatedContext = rotatedImage.getContext('2d')!;
		if (this.yaw > Math.PI / 2 || this.yaw < -Math.PI / 2) {
			image = qImage!;
		}
		if (this.pitch > Math.PI / 2 || this.pitch < -Math.PI / 2) {
			image = image === nImage ? qImage! : nImage!;
		}
		rotatedContext.translate(rotatedImage.width / 2, rotatedImage.height / 2);
		if (!this.isRightHand) {
			rotatedContext.scale(-1, 1);
		}
		if (this.yaw > Math.PI / 2 || this.yaw < -Math.PI / 2) {
			rotatedContext.scale(-1, 1);
		}
		if (this.pitch > Math.PI / 2 || this.pitch < -Math.PI / 2) {
			rotatedContext.scale(1, -1);
			rotatedContext.rotate(Math.PI);
		}
		rotatedContext.scale(
			Math.cos(this.pitch * Math.sin(this.roll)),
			Math.cos(this.pitch * Math.sin(this.yaw))
		);
		rotatedContext.rotate(
			(this.pitch > Math.PI / 2 || this.pitch < -Math.PI / 2 ? 1 : -1) *
				(this.yaw > Math.PI / 2 || this.yaw < -Math.PI / 2 ? 1 : -1) *
				this.roll
		);
		rotatedContext.scale(Math.cos(this.yaw), Math.cos(this.pitch * Math.cos(this.roll)));

		rotatedContext.translate(-rotatedImage.width / 2, -rotatedImage.height / 2);

		try {
			rotatedContext.drawImage(image, 0, 0);

			context.drawImage(
				rotatedImage,
				x - drawSize / 2 + dx * (this.isRightHand ? 1 : -1),
				y - drawSize / 2 + dy,
				drawSize,
				drawSize
			);
		} catch (e) {}
	}
}
