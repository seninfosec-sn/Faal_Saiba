import TopBar from '@/components/passport/TopBar'
import BioPage from '@/components/passport/BioPage'
import { Profile, Missions, CaseFiles, Credentials } from '@/components/passport/Sections'
import BackCover from '@/components/passport/BackCover'

export default function Home() {
  return (
    <>
      <TopBar />
      <main className="overflow-x-clip">
        <BioPage />
        <Profile />
        <Missions />
        <CaseFiles />
        <Credentials />
        <BackCover />
      </main>
    </>
  )
}
