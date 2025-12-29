import Image from "next/image";


const STICKERS = [
    '/images/stickers/cat_01.png',
    '/images/stickers/cat_02_angry.png',
    '/images/stickers/cat_03_stretch.png',
    '/images/stickers/cat_04_ball.png',
    '/images/stickers/cat_05_dizzy.png',
    '/images/stickers/cat_06_love.png',
    '/images/stickers/cat_07_writing.png',
    '/images/stickers/cat_08_hearteyes.png',
];

interface StickerPanelProps {
    onAddSticker: (url: string) => void;
}

export const StickerPanel = ({ onAddSticker }: StickerPanelProps) => {
    return (
        <div className="p-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Stickers</h3>
            <div className="grid grid-cols-3 gap-2">
                {STICKERS.map((url, i) => (
                    <button
                        key={i}
                        onClick={() => onAddSticker(url)}
                        className="aspect-square rounded-lg border border-border hover:border-primary p-2 flex items-center justify-center bg-muted/30 transition-all hover:scale-105 relative"
                    >
                        <Image
                            src={url}
                            alt={`Sticker ${i}`}
                            fill
                            sizes="(max-width: 768px) 33vw, 15vw"
                            className="object-contain p-2 pointer-events-none"
                        />
                    </button>
                ))}
            </div>
            {STICKERS.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-8">No stickers available.</p>
            )}
        </div>
    );
};
