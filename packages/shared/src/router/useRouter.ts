import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { webPath } from '.';

const useRouter = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const toBack = () => navigate(-1);
  const toMain = () => navigate(webPath.main);
  const toCreate = (duplicateId?: string) => {
    const searchParams = new URLSearchParams();
    if (duplicateId) {
      searchParams.set('from', 'duplicate');
      searchParams.set('id', duplicateId);
    }
    navigate(`${webPath.create}${'?' + searchParams.toString()}`);
  };
  const toDetail = ({ uuid, replace }: { uuid: string; replace?: boolean }) => {
    navigate(`${webPath.detail}?id=${uuid}`, { replace });
  };
  const toEdit = (uuid: string) => navigate(`${webPath.edit}?id=${uuid}`);

  const getParams = useMemo(() => {
    const searchParams = new URLSearchParams(location.search);
    const id = searchParams.get('id') ?? '';
    const from = searchParams.get('from');

    return { id, from };
  }, [location]);

  const toSearch = () => console.log('toSearch'); //navigate(webPath.search);
  const toLogin = () => console.log('toLogin'); //navigate(webPath.login);
  const toSetting = () => console.log('toSetting'); //navigate(webPath.setting);

  return {
    toBack,
    toMain,
    toCreate,
    toDetail,
    toEdit,
    getParams,
    toSearch,
    toLogin,
    toSetting,
  };
};

export default useRouter;
