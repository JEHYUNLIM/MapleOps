'use client'; // 이 컴포넌트에서는 브라우저의 이벤트(클릭, 상태 변화)를 사용하겠다고 선언

import Link from 'next/link';
import { useState, use } from 'react'; // use 훅 추가 (React 19에서 Promise를 풀 때 사용)

interface UserDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function UserDetailPage({ params }: UserDetailPageProps) {
  // 클라이언트 컴포넌트('use client')에서는 await 대신 React의 use() 훅으로 Promise를 풉니다.
  const { id } = use(params);

  // 현재 선택된 탭을 기억하는 상태값 (기본값: 'info')
  const [activeTab, setActiveTab] = useState<'info' | 'characters' | 'logs'>(
    'info',
  );

  return (
    <div>
      {/* 상단 네비게이션 및 타이틀 */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/users" className="text-sm text-blue-600 hover:underline">
            &larr; 유저 목록으로 돌아가기
          </Link>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            유저 상세 정보 <span className="text-gray-500">#{id}</span>
          </h2>
        </div>
        <button className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          강제 접속 종료
        </button>
      </div>

      {/* 탭 기반 UI 영역 */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
        {/* 탭 버튼 영역 */}
        <div className="border-b border-gray-200 bg-gray-50 flex">
          <button
            onClick={() => setActiveTab('info')}
            className={`px-6 py-4 text-sm font-medium ${
              activeTab === 'info'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            기본 정보
          </button>
          <button
            onClick={() => setActiveTab('characters')}
            className={`px-6 py-4 text-sm font-medium ${
              activeTab === 'characters'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            캐릭터 목록
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-6 py-4 text-sm font-medium ${
              activeTab === 'logs'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            접속/거래 로그
          </button>
        </div>

        {/* 탭 내용 영역 */}
        <div className="p-6">
          {activeTab === 'info' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                계정 기본 정보
              </h3>
              <p className="text-gray-600">
                이곳에 UID {id}의 계정 상태, 보유 재화, 제재 내역 등이
                들어갑니다.
              </p>
            </div>
          )}
          {activeTab === 'characters' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                보유 캐릭터
              </h3>
              <p className="text-gray-600">
                이곳에 월드별로 생성된 캐릭터 목록이 리스트 형태로 들어갑니다.
              </p>
            </div>
          )}
          {activeTab === 'logs' && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                최근 활동 로그
              </h3>
              <p className="text-gray-600">
                Kafka와 Elasticsearch에서 수집한 실시간 로그가 이곳에
                검색됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
