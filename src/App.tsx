/**
 * 剪贴板助手主应用组件
 */
import { useClipboard } from "./hooks/useClipboard";
import { TextArea } from "./components/ui/TextArea";
import { Button } from "./components/ui/Button";
import { ClipboardHistory } from "./components/features/ClipboardHistory";
import { ICON_MAPPING } from "./constants";

export default function App() {
  const { text, clips, setText, read, write } = useClipboard();

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-xl mx-auto">
        <div className="bg-white border border-gray-200 p-8 animate-fade-in">
          <h1 className="text-xl font-light text-gray-900 mb-8 text-center tracking-wide">
            剪贴板助手
          </h1>

          {/* 编辑区 */}
          <TextArea
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="输入文本内容..."
          />

          {/* 操作按钮 */}
          <div className="flex gap-4 mb-12">
            <Button
              variant="secondary"
              onClick={read}
              icon={ICON_MAPPING.DOWNLOAD}
              className="flex-1"
            >
              读取
            </Button>
            <Button
              variant="primary"
              onClick={write}
              icon={ICON_MAPPING.SAVE}
              className="flex-1"
            >
              保存
            </Button>
          </div>

          {/* 历史记录 */}
          <div>
            <h2 className="text-sm font-light text-gray-600 mb-4 tracking-wide uppercase">
              历史记录
            </h2>
            <div className="max-h-72 overflow-y-auto">
              <ClipboardHistory clips={clips} onSelectItem={setText} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
