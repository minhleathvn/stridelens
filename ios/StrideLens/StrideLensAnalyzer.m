#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(StrideLensAnalyzer, NSObject)

RCT_EXTERN_METHOD(analyzeClip:(NSString *)uri
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
