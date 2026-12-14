<?php
namespace app\admin\controller;
use think\facade\Db;
use think\facade\Cache;

class Collect extends Base
{
    public function __construct()
    {
        parent::__construct();
    }

    public function index()
    {
        $config = config('maccms');
        if (empty($config['collect']['manga'])) {
            $config['collect']['manga'] = [
                'status' => '0',
                'hits_start' => '',
                'hits_end' => '',
                'updown_start' => '',
                'updown_end' => '',
                'score' => '0',
                'pic' => '0',
                'psernd' => '0',
                'psesyn' => '0',
                'filter' => '',
                'thesaurus' => '',
                'words' => '',
                'inrule' => ',a',
                'uprule' => ',a',
            ];
            mac_arr2file(APP_PATH . 'extra/maccms.php', $config);
        }

        $param = input();
        $param['page'] = intval($param['page']) < 1 ? 1 : $param['page'];
        $param['limit'] = intval($param['limit']) < 1 ? 100 : $param['limit'];
        $where = [];

        $order = 'collect_id desc';
        $res = (new \app\common\model\Collect())->listData($where, $order, $param['page'], $param['limit']);

        $this->assign('list', $res['list']);
        $this->assign('total', $res['total']);
        $this->assign('page', $res['page']);
        $this->assign('limit', $res['limit']);

        $param['page'] = '{page}';
        $param['limit'] = '{limit}';
        $this->assign('param', $param);

        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_vod';
        $collect_break_vod = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_art';
        $collect_break_art = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_actor';
        $collect_break_actor = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_role';
        $collect_break_role = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_website';
        $collect_break_website = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_manga';
        $collect_break_manga = Cache::get($key);

        $this->assign('collect_break_vod', $collect_break_vod);
        $this->assign('collect_break_art', $collect_break_art);
        $this->assign('collect_break_actor', $collect_break_actor);
        $this->assign('collect_break_role', $collect_break_role);
        $this->assign('collect_break_website', $collect_break_website);
        $this->assign('collect_break_manga', $collect_break_manga);

        $this->assign('title',lang('admin/collect/title'));
        return $this->fetch('admin@collect/index');
    }

    public function test()
    {
        $param = input();
        $res = (new \app\common\model\Collect())->vod($param);
        // 测试成功后轮换一次性 CSRF 令牌并回写，避免后续“保存”携带过期令牌被 403 拦截
        if (is_array($res)) {
            if (!isset($res['data']) || !is_array($res['data'])) {
                $res['data'] = [];
            }
            $res['data']['__token__'] = token('__token__');
        }
        return json($res);
    }

    public function info()
    {
        if (Request()->isPost()) {
            $param = input('post.');
            // CSRF 已在 Base 构造函数由 AdminCsrf 中间件强制校验通过，这里不再做二次令牌校验，
            // 避免中间件轮换令牌后控制器再校验旧令牌导致“请不要重复提交表单”误拒。
            $res = (new \app\common\model\Collect())->saveData($param);
            if ($res['code'] > 1) {
                return $this->error($res['msg']);
            }
            return $this->success($res['msg']);
        }

        $id = input('id');
        $where = [];
        $where['collect_id'] = ['eq', $id];
        $res = (new \app\common\model\Collect())->infoData($where);
        $this->assign('info', $res['info']);
        $this->assign('title', lang('admin/collect/title'));
        return $this->fetch('admin@collect/info');
    }

    public function del()
    {
        $param = input();
        $ids = $param['ids'];

        if (!empty($ids)) {
            $where = [];
            $where['collect_id'] = ['in', $ids];

            $res = (new \app\common\model\Collect())->delData($where);
            if ($res['code'] > 1) {
                return $this->error($res['msg']);
            }
            return $this->success($res['msg']);
        }
        return $this->error(lang('param_err'));
    }

    public function union()
    {
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_vod';
        $collect_break_vod = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_art';
        $collect_break_art = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_actor';
        $collect_break_actor = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_role';
        $collect_break_role = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_website';
        $collect_break_website = Cache::get($key);
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_manga';
        $collect_break_manga = Cache::get($key);

        $this->assign('collect_break_vod', $collect_break_vod);
        $this->assign('collect_break_art', $collect_break_art);
        $this->assign('collect_break_actor', $collect_break_actor);
        $this->assign('collect_break_role', $collect_break_role);
        $this->assign('collect_break_website', $collect_break_website);
        $this->assign('collect_break_manga', $collect_break_manga);

        $this->assign('title', lang('admin/collect/title'));
        return $this->fetch('admin@collect/union');
    }

    public function load()
    {
        $param = input();
        $key = $GLOBALS['config']['app']['cache_flag']. '_'. 'collect_break_' . $param['flag'];
        $collect_break = Cache::get($key);
        $url = $this->_ref;
        if (!empty($collect_break)) {
            echo lang('admin/collect/load_break');
            $url = $collect_break;
        }
        mac_jump($url);
    }

    public function api($pp = [])
    {
        $param = input();
        if (!empty($pp)) {
            $param = $pp;
        }

        // 批量采集入口：传 ids（资源站 collect_id 列表）且无 cjurl 时，对多个资源站按 h 时间范围依次采集
        // 复用 collect/api 权限节点，避免新增 action 被 admin_auth 拦截
        if (empty($param['cjurl']) && !empty($param['ids'])) {
            return $this->batchCollect($param);
        }

        $type_list = (new \app\common\model\Type())->getCache('type_list');
        $this->assign('type_list', $type_list);

        if (!empty($param['pg'])) {
            $param['page'] = $param['pg'];
            unset($param['pg']);
        }
        @session_write_close();

        $mid = $param['mid'] ?? '';
        if ($mid == '' || $mid == '1') {
            return $this->vod($param);
        } elseif ($mid == '2') {
            return $this->art($param);
        } elseif ($mid == '8') {
            return $this->actor($param);
        }
        elseif ($mid == '9') {
            return $this->role($param);
        }
        elseif ($mid == '11') {
            return $this->website($param);
        }
        elseif ($mid == '12') {
            return $this->manga($param);
        }
        return $this->error(lang('param_err'));
    }

    /**
     * 批量采集：按资源站 ids 循环调用 api()，h 控制时间范围（24=当天 168=本周 空=全部）
     * 流式输出每个资源站的采集进度，与单站采集页体验一致
     */
    private function batchCollect($param)
    {
        $ids = $param['ids'] ?? '';
        $idsArr = is_array($ids) ? $ids : explode(',', (string)$ids);
        $idsArr = array_values(array_filter(array_map('intval', $idsArr)));
        if (empty($idsArr)) {
            return $this->error(lang('param_err'));
        }
        $h = isset($param['h']) ? (string)$param['h'] : '';

        $rows = Db::name('collect')->where('collect_id', 'in', $idsArr)->order('collect_id asc')->select();
        if (empty($rows)) {
            return $this->error(lang('param_err'));
        }

        @session_write_close();
        mac_echo('<title>batch collecting..</title>');
        mac_echo('<style type="text/css">body{font-size:12px;color:#333333;line-height:21px;}span{font-weight:bold;color:#FF0000}.site-hd{margin:8px 0 2px;padding:4px 8px;background:#f2f2f2;font-weight:bold;}.done{color:#009688;font-weight:bold;margin-top:8px;}</style>');

        $total = count($rows);
        $n = 0;
        foreach ($rows as $vo) {
            $n++;
            // 每个资源站前输出站头，便于在多窗口并行采集时区分进度
            mac_echo('<div class="site-hd">[' . $n . '/' . $total . '] ' . htmlspecialchars((string)$vo['collect_name']) . ' ' . htmlspecialchars((string)$vo['collect_url']) . '</div>');
            // 参数与 collect/index.html 每行的单站采集链接保持一致
            $p = [
                'ac' => 'cj',
                'cjflag' => md5($vo['collect_url']),
                'cjurl' => $vo['collect_url'],
                'h' => $h,
                't' => '',
                'ids' => '',
                'wd' => '',
                'type' => $vo['collect_type'],
                'mid' => $vo['collect_mid'],
                'opt' => $vo['collect_opt'],
                'sync_pic_opt' => $vo['collect_sync_pic_opt'],
                'filter' => $vo['collect_filter'],
                'filter_from' => $vo['collect_filter_from'],
                'filter_year' => $vo['collect_filter_year'],
                'param' => base64_encode((string)$vo['collect_param']),
            ];
            $this->api($p);
        }
        mac_echo('<div class="done">批量采集完成，共 ' . $total . ' 个资源站</div>');
    }

    public function timing()
    {
        $res = (new \app\common\model\Vod())->updateToday('type');
        $this->assign('vod_type_ids_today', $res['data']);

        $this->assign('title', lang('menu/collect_timming'));
        return $this->fetch('admin@collect/timing');
    }

    private function loadBindConfig()
    {
        $file = APP_PATH . 'extra/bind.php';
        if (is_file($file)) {
            if (function_exists('opcache_invalidate')) {
                opcache_invalidate($file, true);
            }
            $data = include $file;
            return is_array($data) ? $data : [];
        }
        return [];
    }

    public function clearbind()
    {
        $param = input();
        $config = [];
        if(!empty($param['cjflag'])){
            $bind_list = $this->loadBindConfig();
            foreach($bind_list as $k=>$v){
                if(strpos($k,$param['cjflag'])===false){
                    $config[$k] = $v;
                }
            }
        }

        $res = mac_arr2file( APP_PATH .'extra/bind.php', $config);
        if($res===false){
            return json(['code'=>0,'msg'=>lang('clear_err')]);
        }
        return json(['code'=>1,'msg'=>lang('clear_ok')]);
    }

    public function bind()
    {
        $param = input();
        $ids = $param['ids'];
        $col = $param['col'];
        $val = $param['val'];

        if(!empty($col)){
            $config = $this->loadBindConfig();
            $config[$col] = intval($val);
            $data = [];
            $data['id'] = $col;
            $data['st'] = 0;
            $data['local_type_id'] = $val;
            $data['local_type_name'] = '';
            if(intval($val)>0){
                $data['st'] = 1;
                $type_list = (new \app\common\model\Type())->getCache('type_list');
                $data['local_type_name'] = $type_list[$val]['type_name'];
            }

            $res = mac_arr2file( APP_PATH .'extra/bind.php', $config);
            if($res===false){
                return $this->error(lang('save_err'));
            }
            $data['__token__'] = mac_admin_csrf_token();
            return $this->success(lang('save_ok'),null, $data);
        }
        return $this->error(lang('param_err'));
    }

    private function normalizeCollectParam($param): array
    {
        if (!is_array($param) || empty($param)) {
            $param = input();
        }
        return is_array($param) ? $param : [];
    }

    public function vod($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if(($param['ac'] ?? '') != 'list'){
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_vod';
            Cache::set($key, url('collect/api').'?'. http_build_query($param) );
        }
        $res = (new \app\common\model\Collect())->vod($param);
        if($res['code']>1){
            return $this->error($res['msg']);
        }

        if(($param['ac'] ?? '') == 'list'){
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');

            foreach($res['type'] as $k=>$v){
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if( $local_id>0 ){
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $type_list[$local_id]['type_name'];
                    if(empty($type_name)){
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page',$res['page']);
            $this->assign('type',$res['type']);
            $this->assign('list',$res['data']);

            $this->assign('total',$res['page']['recordcount']);
            $this->assign('page',$res['page']['page']);
            $this->assign('limit',$res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param',$param);

            $this->assign('param_str',http_build_query($param)) ;

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/vod');
        }
        $page_now = isset($param['page']) && strlen($param['page']) > 0 ? (int)$param['page'] : 1;
        $reverse = $this->isReverseCollectAll($param);

        // 倒序采集（仅“采集所有”）：首站先探测总页数，再从末页开始落库，逐步回退到首页
        if ($reverse && $page_now <= 1) {
            $pagecount = (int)$res['page']['pagecount'];
            if ($pagecount > 1) {
                $param['page'] = $pagecount;
                if (ENTRANCE == 'api') {
                    $model = new \app\common\model\Collect();
                    $res = $model->vod($param);
                    if ($res['code'] > 1) {
                        $msg = isset($res['msg']) ? $res['msg'] : '';
                        throw new \RuntimeException($msg);
                    }
                    $model->vod_data($param, $res);
                    return;
                }
                $url = url('api') . '?' . http_build_query($param);
                $sec = !empty($GLOBALS['config']['app']['collect_timespan']) ? $GLOBALS['config']['app']['collect_timespan'] : 3;
                mac_jump($url, $sec);
                return;
            }
        }

        mac_echo('<title>' . $page_now . '/' . (int)$res['page']['pagecount'] . ' collecting..</title>');
        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->vod_data($param,$res );
    }

    /**
     * 是否为“采集所有”的倒序采集：无 h/rday 时间范围，且非勾选采集(cjsel)/当天本周(cjday)
     */
    private function isReverseCollectAll($param): bool
    {
        $h = trim((string)($param['h'] ?? ''));
        $rday = trim((string)($param['rday'] ?? ''));
        if ($h === '' && $rday !== '') {
            $h = $rday;
        }
        $ac = (string)($param['ac'] ?? '');
        return $h === '' && $ac !== 'cjsel' && $ac !== 'cjday';
    }

    public function art($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if(($param['ac'] ?? '') != 'list'){
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_art';
            Cache::set($key, url('collect/api').'?'. http_build_query($param) );
        }
        $res = (new \app\common\model\Collect())->art($param);
        if($res['code']>1){
            return $this->error($res['msg']);
        }

        if(($param['ac'] ?? '') == 'list'){
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');

            foreach($res['type'] as $k=>$v){
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if( $local_id>0 ){
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $type_list[$local_id]['type_name'];
                    if(empty($type_name)){
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page',$res['page']);
            $this->assign('type',$res['type']);
            $this->assign('list',$res['data']);

            $this->assign('total',$res['page']['recordcount']);
            $this->assign('page',$res['page']['page']);
            $this->assign('limit',$res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param',$param);

            $this->assign('param_str',http_build_query($param)) ;

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/art');
        }

        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->art_data($param,$res );
    }

    public function actor($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if(($param['ac'] ?? '') != 'list'){
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_actor';
            Cache::set($key, url('collect/api').'?'. http_build_query($param) );
        }
        $res = (new \app\common\model\Collect())->actor($param);
        if($res['code']>1){
            return $this->error($res['msg']);
        }

        if(($param['ac'] ?? '') == 'list'){
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');

            foreach($res['type'] as $k=>$v){
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if( $local_id>0 ){
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $type_list[$local_id]['type_name'];
                    if(empty($type_name)){
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page',$res['page']);
            $this->assign('type',$res['type']);
            $this->assign('list',$res['data']);

            $this->assign('total',$res['page']['recordcount']);
            $this->assign('page',$res['page']['page']);
            $this->assign('limit',$res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param',$param);

            $this->assign('param_str',http_build_query($param)) ;

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/actor');
        }

        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->actor_data($param,$res );
    }

    public function role($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if (($param['ac'] ?? '') != 'list') {
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_role';
            Cache::set($key, url('collect/api') . '?' . http_build_query($param));
        }
        $res = (new \app\common\model\Collect())->role($param);
        if ($res['code'] > 1) {
            return $this->error($res['msg']);
        }

        if (($param['ac'] ?? '') == 'list') {
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');

            foreach ($res['type'] as $k => $v) {
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if ($local_id > 0) {
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $type_list[$local_id]['type_name'];
                    if (empty($type_name)) {
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page', $res['page']);
            $this->assign('type', $res['type']);
            $this->assign('list', $res['data']);

            $this->assign('total', $res['page']['recordcount']);
            $this->assign('page', $res['page']['page']);
            $this->assign('limit', $res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param', $param);

            $this->assign('param_str', http_build_query($param));

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/role');
        }

        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->role_data($param,$res );
    }

    public function website($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if (($param['ac'] ?? '') != 'list') {
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_website';
            Cache::set($key, url('collect/api') . '?' . http_build_query($param));
        }
        $res = (new \app\common\model\Collect())->website($param);
        if ($res['code'] > 1) {
            return $this->error($res['msg']);
        }

        if (($param['ac'] ?? '') == 'list') {
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');

            foreach ($res['type'] as $k => $v) {
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if ($local_id > 0) {
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $type_list[$local_id]['type_name'];
                    if (empty($type_name)) {
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page', $res['page']);
            $this->assign('type', $res['type']);
            $this->assign('list', $res['data']);

            $this->assign('total', $res['page']['recordcount']);
            $this->assign('page', $res['page']['page']);
            $this->assign('limit', $res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param', $param);

            $this->assign('param_str', http_build_query($param));

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/website');
        }

        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->website_data($param,$res );
    }

    public function manga($param = [])
    {
        $param = $this->normalizeCollectParam($param);
        if (empty($param['cjurl']) || empty($param['cjflag'])) {
            return $this->error(lang('param_err'));
        }
        if(($param['ac'] ?? '') != 'list'){
            $key = $GLOBALS['config']['app']['cache_flag']. '_'.'collect_break_manga';
            Cache::set($key, url('collect/api').'?'. http_build_query($param) );
        }
        $res = (new \app\common\model\Collect())->manga($param);
        if($res['code']>1){
            return $this->error($res['msg']);
        }

        if(($param['ac'] ?? '') == 'list'){
            $bind_list = config('bind');
            $type_list = (new \app\common\model\Type())->getCache('type_list');
            $manga_type_list = [];
            foreach($type_list as $k=>$v){
                if($v['type_mid'] == 12){
                    $manga_type_list[$k] = $v;
                }
            }
            $this->assign('type_list', $manga_type_list);

            foreach($res['type'] as $k=>$v){
                $key = $param['cjflag'] . '_' . $v['type_id'];
                $res['type'][$k]['isbind'] = 0;
                $local_id = intval($bind_list[$key]);
                if( $local_id>0 ){
                    $res['type'][$k]['isbind'] = 1;
                    $res['type'][$k]['local_type_id'] = $local_id;
                    $type_name = $manga_type_list[$local_id]['type_name'];
                    if(empty($type_name)){
                        $type_name = lang('unknown_type');
                    }
                    $res['type'][$k]['local_type_name'] = $type_name;
                }
            }

            $this->assign('page',$res['page']);
            $this->assign('type',$res['type']);
            $this->assign('list',$res['data']);

            $this->assign('total',$res['page']['recordcount']);
            $this->assign('page',$res['page']['page']);
            $this->assign('limit',$res['page']['pagesize']);

            $param['page'] = '{page}';
            $param['limit'] = '{limit}';
            $this->assign('param',$param);

            $this->assign('param_str',http_build_query($param)) ;

            $this->assign('title', lang('admin/collect/title'));
            return $this->fetch('admin@collect/manga');
        }

        mac_echo('<style type="text/css">body{font-size:12px;color: #333333;line-height:21px;}span{font-weight:bold;color:#FF0000}</style>');
        (new \app\common\model\Collect())->manga_data($param,$res );
    }
}
