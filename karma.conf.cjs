module.exports = function(config) {
 config.set({frameworks:['jasmine'],files:['.test-build/reading.spec.js'],reporters:['progress','junit'],junitReporter:{outputDir:'reports',outputFile:'junit.xml',useBrowserName:false},browsers:['ChromeHeadless'],singleRun:true});
};
