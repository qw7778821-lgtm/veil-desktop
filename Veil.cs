using System;
using System.IO;
using System.Reflection;
using System.Windows.Forms;
using System.Drawing;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Web.WebView2.Core;
using System.Threading.Tasks;

class Window:Form {
    readonly WebView2 web=new WebView2 {Dock=DockStyle.Fill};
    readonly bool test;
    public Window(bool verify){
        test=verify;Text="隐墨   ·   Veil";ClientSize=new Size(1120,770);MinimumSize=new Size(745,625);
        StartPosition=FormStartPosition.CenterScreen;
        Controls.Add(web); Shown+=async(_,_)=>await Start();
    }
    void Error(Exception problem){
        if(test){File.WriteAllText("verify-error.txt",problem.ToString());Environment.Exit(2);}
        MessageBox.Show("请安装或更新 Microsoft Edge WebView2 运行时。\n"+problem.Message,"Veil");Close();
    }
    async Task Start(){
        try{
            var folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"QW","Veil","Renderer");
            var env=await CoreWebView2Environment.CreateAsync(null,folder);
            var config=env.CreateCoreWebView2ControllerOptions();
            config.IsInPrivateModeEnabled=true;
            await web.EnsureCoreWebView2Async(env,config);
            var core=web.CoreWebView2;
            core.Settings.AreDevToolsEnabled=false;
            core.Settings.IsStatusBarEnabled=false;
            core.NewWindowRequested+=(_,e)=>e.Handled=true;
            // NavigateToString may start on a data URI before reporting about:blank.
            // Only the first app-initiated load of the embedded document is allowed.
            bool initialLoad=true;
            core.NavigationStarting+=(_,e)=>{
                if(!initialLoad || e.IsUserInitiated || e.IsRedirected){e.Cancel=true;return;}
                initialLoad=false;
            };
            core.DownloadStarting+=(_,e)=>e.Cancel=true;
            core.WebMessageReceived+=(_,e)=>{
                if(initialLoad||e.Source!=core.Source)return;
                try{
                    var data=Convert.FromBase64String(e.TryGetWebMessageAsString());
                    if(!data.AsSpan().StartsWith(new byte[]{137,80,78,71,13,10,26,10}))return;
                    if(test){File.WriteAllBytes("proof.png",data);Console.WriteLine("PASS WebView2 and PNG");Environment.Exit(0);return;}
                    using var dialog=new SaveFileDialog {DefaultExt="png",Filter="PNG|*.png",FileName="Veil-"+DateTime.Now.ToString("yyyyMMdd-HHmmss")+".png"};
                    if(dialog.ShowDialog(this)==DialogResult.OK)File.WriteAllBytes(dialog.FileName,data);
                }catch(Exception err){if(test)Error(err);else MessageBox.Show(err.Message,"保存失败");}
            };
            if(test)core.NavigationCompleted+=async(_,e)=>{
                try{
                    if(!e.IsSuccess)throw new Exception("Embedded document: "+e.WebErrorStatus.ToString());
                    string result=await core.ExecuteScriptAsync("""
                    $('try').click();let r0=boxes[0];change([normalized({x:r0.x+250,y:r0.y+175},{x:r0.x+650,y:r0.y+230},r0,0)]);$('apply').click();$('horiz').click();$('undo').click();$('redo').click();$('reviewBtn').click();masks.length
                    """);
                    if(result!="2")throw new Exception("Mask failure");
                    for(int n=0;n<60;n++){
                        await Task.Delay(100);
                        if(await core.ExecuteScriptAsync("preview.naturalWidth===area.width && output?.type==='image/png' && boxes.every(b=>ctx.getImageData(b.x+350,b.y+200,1,1).data[0]===18)")=="true"){
                            await core.ExecuteScriptAsync("$('save').click()");return;
                        }
                    }
                    throw new Exception("Preview failure");
                }catch(Exception err){Error(err);}
            };
            using var html=new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream("Veil.html"));
            core.NavigateToString(html.ReadToEnd());
        }catch(Exception err){Error(err);}
    }
    [STAThread] static void Main(string[] args){
        ApplicationConfiguration.Initialize();
        Application.Run(new Window(args.Length==1&&args[0]=="--verify"));
    }
}
