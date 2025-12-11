# GitHub 个人访问令牌设置指南

由于自动认证可能存在问题，您可以手动生成GitHub个人访问令牌来进行认证。

## 生成个人访问令牌

1. 访问GitHub网站并登录
2. 点击右上角的头像，选择「Settings」
3. 在左侧菜单中选择「Developer settings」
4. 选择「Personal access tokens」>「Tokens (classic)」
5. 点击「Generate new token」>「Generate new token (classic)」
6. 输入令牌描述（如"Git认证令牌"）
7. 勾选所需权限：
   - repo (所有repo权限)
   - workflow
8. 点击底部的「Generate token」
9. 复制生成的令牌（重要：只显示一次）

## 使用令牌进行Git认证

生成令牌后，您可以使用以下方法之一进行认证：

### 方法1：在Git命令中直接使用令牌

```bash
git push https://<token>@github.com/devid007007/zimushengchengqi.git master
```

将`<token>`替换为您生成的个人访问令牌。

### 方法2：配置Git凭证助手

1. 打开命令提示符
2. 运行以下命令：
   ```bash
git config --global credential.helper store
   ```
3. 首次推送时，Git会提示您输入用户名和密码
4. 用户名输入您的GitHub用户名
5. 密码输入您生成的个人访问令牌

这样Git会将凭证存储在本地，以后就不需要再次输入了。

## 验证推送结果

推送完成后，您可以：
1. 刷新GitHub仓库页面，查看是否有新的提交
2. 使用`git log --oneline`查看本地提交历史
3. 使用`git branch -vv`查看本地分支与远程分支的关联状态