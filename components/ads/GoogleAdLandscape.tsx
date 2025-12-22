"use client";

export function GoogleAdLandscape() {
    return (
        <div className="w-full flex justify-center my-8">
            <div className="min-h-[90px] w-full max-w-[1200px] overflow-hidden">
                <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7717354278227896"
                    crossOrigin="anonymous"></script>

                <ins className="adsbygoogle"
                    style={{ display: "block" }}
                    data-ad-client="ca-pub-7717354278227896"
                    data-ad-slot="1159931169"
                    data-ad-format="auto"
                    data-full-width-responsive="true"></ins>
                <script>
                    (adsbygoogle = window.adsbygoogle || []).push({ });
                </script>
            </div>
        </div>
    );
}
