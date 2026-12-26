import Cocoa
import WebKit
import UniformTypeIdentifiers

final class Veil:NSObject,NSApplicationDelegate,WKUIDelegate,WKNavigationDelegate,WKScriptMessageHandler {
    var window:NSWindow!
    var web:WKWebView!
    let test=CommandLine.arguments.contains("--verify")
    func applicationDidFinishLaunching(_ n:Notification){
        let menu=NSMenu()
        func group(_ name:String,_ items:[(String,Selector,String)]) {
            let child=NSMenu(title:name)
            for (title,selector,key) in items {child.addItem(withTitle:title,action:selector,keyEquivalent:key)}
            let item=NSMenuItem();item.submenu=child;menu.addItem(item)
        }
        group("Veil",[("退出隐墨",#selector(NSApplication.terminate(_:)),"q")])
        group("编辑",[("粘贴",#selector(NSText.paste(_:)),"v"),("复制",#selector(NSText.copy(_:)),"c")])
        NSApp.mainMenu=menu
        let config=WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.userContentController.add(self,name:"savePNG")
        web=WKWebView(frame:NSRect(x:0,y:0,width:1100,height:760),configuration:config)
        web.uiDelegate=self;web.navigationDelegate=self
        window=NSWindow(contentRect:web.frame,styleMask:[.titled,.closable,.miniaturizable,.resizable],backing:.buffered,defer:false)
        window.title="隐墨   ·   Veil";window.contentView=web;window.minSize=NSSize(width:740,height:610)
        window.isReleasedWhenClosed=false;window.center()
        if !test {window.makeKeyAndOrderFront(nil);NSApp.activate(ignoringOtherApps:true)}
        guard let url=Bundle.main.url(forResource:"Veil",withExtension:"html"),let html=try? String(contentsOf:url,encoding:.utf8) else{exit(1)}
        web.loadHTMLString(html,baseURL:nil)
        if test {DispatchQueue.main.asyncAfter(deadline:.now()+15){exit(9)}}
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool{true}
    func webView(_ webView:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void){
        decisionHandler(action.request.url?.absoluteString=="about:blank" ? .allow:.cancel)
    }
    func webView(_ w:WKWebView,didFinish navigation:WKNavigation!){
        guard test else{return}
        w.evaluateJavaScript("""
        $('try').click();let r0=boxes[0];change([normalized({x:r0.x+250,y:r0.y+175},{x:r0.x+650,y:r0.y+230},r0,0)]);$('apply').click();$('horiz').click();$('undo').click();$('redo').click();$('reviewBtn').click();masks.length
        """){v,err in
            guard (v as? Int)==2 else{print(String(describing:err));exit(2)}
            DispatchQueue.main.asyncAfter(deadline:.now()+0.8){
                w.evaluateJavaScript("preview.naturalWidth===area.width && output.type==='image/png' && boxes.every(b=>ctx.getImageData(b.x+350,b.y+200,1,1).data[0]===18)"){v,err in
                    guard v as? Bool==true else{print(String(describing:err));exit(3)}
                    w.takeSnapshot(with:nil){image,_ in
                        if let tiff=image?.tiffRepresentation,let png=NSBitmapImageRep(data:tiff)?.representation(using:.png,properties:[:]){
                           try? png.write(to:URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/veil-test.png"))
                        }
                        print("PASS WebKit launch, two masks, switch, history, PNG preview");exit(0)
                    }
                }
            }
        }
    }
    func webView(_ w:WKWebView,runOpenPanelWith p:WKOpenPanelParameters,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping([URL]?)->Void){
        let box=NSOpenPanel();box.allowedContentTypes=[.png,.jpeg,.webP];box.allowsMultipleSelection=true
        box.beginSheetModal(for:window){response in completionHandler(response == .OK ? box.urls:nil)}
    }
    func webView(_ w:WKWebView,runJavaScriptAlertPanelWithMessage message:String,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping()->Void){
        let a=NSAlert();a.messageText="隐墨";a.informativeText=message;a.beginSheetModal(for:window){_ in completionHandler()}
    }
    func webView(_ w:WKWebView,runJavaScriptConfirmPanelWithMessage message:String,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping(Bool)->Void){
        let a=NSAlert();a.messageText=message;a.addButton(withTitle:"移除");a.addButton(withTitle:"取消")
        a.beginSheetModal(for:window){result in completionHandler(result == .alertFirstButtonReturn)}
    }
    func userContentController(_ c:WKUserContentController,didReceive message:WKScriptMessage){
        guard message.frameInfo.isMainFrame,message.name=="savePNG",let text=message.body as? String,
              let data=Data(base64Encoded:text),data.starts(with:[137,80,78,71,13,10,26,10]) else{return}
        let dialog=NSSavePanel();dialog.allowedContentTypes=[.png];dialog.nameFieldStringValue="Veil-\(Int(Date().timeIntervalSince1970)).png"
        dialog.beginSheetModal(for:window){response in
            guard response == .OK,let url=dialog.url else{return}
            do {try data.write(to:url,options:.atomic)}
            catch {NSApp.presentError(error)}
        }
    }
}
let app=NSApplication.shared,delegate=Veil()
app.setActivationPolicy(.regular);app.delegate=delegate;app.run()
