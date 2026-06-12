const { BrainComputerInterface } = require('./bci');
const bci = new BrainComputerInterface();

bci.on('thought', (thought) => {
  console.log(`You thought: ${thought}`);
});

bci.connect(() => {
  console.log('Echo Mind is listening...');
});