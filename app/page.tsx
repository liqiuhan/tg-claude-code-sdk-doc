import fs from 'fs';
import path from 'path';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import 'github-markdown-css/github-markdown.css';

export default function Home() {
  const markdownPath = path.join(process.cwd(), '天工-claude-agent-sdk调研.md');
  const markdownContent = fs.readFileSync(markdownPath, 'utf8');

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 20px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          padding: '60px',
          marginBottom: '40px'
        }}>
          <article className="markdown-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={{
                img: ({ node, ...props }) => {
                  const src = props.src || '';
                  // 处理相对路径的图片
                  const imageSrc = src.startsWith('http') ? src : `/${src}`;
                  return (
                    <img
                      {...props}
                      src={imageSrc}
                      style={{
                        maxWidth: '100%',
                        height: 'auto',
                        borderRadius: '8px',
                        margin: '20px 0'
                      }}
                      alt={props.alt || ''}
                    />
                  );
                }
              }}
            >
              {markdownContent}
            </ReactMarkdown>
          </article>
        </div>
        
        <footer style={{
          textAlign: 'center',
          color: 'white',
          padding: '20px',
          fontSize: '14px'
        }}>
          <p>© 2025 天工数据生产 Agent 调研报告</p>
        </footer>
      </div>
    </div>
  );
}
