\  
 
enum ANALOG_PORTS {
    //% block="A0"
    A0,
    //% block="A1"
    A1,
	//% block="A2"
    A2,
    //% block="A3"
    A3,
	
}

//% color="#c953ae" iconWidth=50 iconHeight=40
namespace soundsens {
    //% block="Διάβασε το επίπεδο του ήχου στο pin [PIN] σε dB" blockType="reporter"
	//% PIN.shadow="dropdown" PIN.options="ANALOG_PORTS" PIN.defl="ANALOG_PORTS.A0"
	//% weight=90
	export function getSoundDB(parameter: any, block: any) {
		let pin = parameter.PIN.code;
		if (Generator.board === 'arduino') {
			Generator.addInclude(`soundToDb`,
				`float soundToDb(int pin) {\n` +
				`  const float REF_DB = 94.0;  // calibration reference (dB)\n` +
				`  int raw = analogRead(pin);\n` +
				`  if (raw <= 0) return 0.0;\n` +
				`  float db = 20.0 * log10((float)raw / 1023.0) + REF_DB;\n` +
				`  if (db < 0.0) db = 0.0;\n` +
				`  return db;\n` +
				`}`
			);
			Generator.addCode(`soundToDb(${pin})`);
		}
	}
	//% block="Διάβασε το επίπεδο του ήχου στο pin [PIN] (raw 0-1023)" blockType="reporter"
	//% PIN.shadow="dropdown" PIN.options="ANALOG_PORTS" PIN.defl="ANALOG_PORTS.A0"
	//% weight=90
	export function getSoundRaw(parameter: any, block: any) {
		let pin = parameter.PIN.code;
		if (Generator.board === 'arduino') {
			Generator.addCode(`analogRead(${pin})`);
		}
	}

	//% block="Διάβασε το επίπεδο του ήχου στο pin [PIN] σε Volt" blockType="reporter"
	//% PIN.shadow="dropdown" PIN.options="ANALOG_PORTS" PIN.defl="ANALOG_PORTS.A0"
	//% weight=90
	export function getSoundVolt(parameter: any, block: any) {
		let pin = parameter.PIN.code;
		if (Generator.board === 'arduino') {
			Generator.addCode(`(analogRead(${pin}) * (5.0 / 1023.0))`);
		}
	}
}

